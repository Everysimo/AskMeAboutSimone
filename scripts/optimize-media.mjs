import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, renameSync, statSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, simplify, textureCompress, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

const MEDIA_DIR = path.resolve(process.cwd(), 'public', 'media');
const FORCE = process.argv.includes('--force');

function walkFiles(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

function fmtKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function optimizeGlb() {
  const glbPath = path.join(MEDIA_DIR, 'Simone.glb');
  const lod0Path = path.join(MEDIA_DIR, 'Simone-lod0.glb');
  if (!existsSync(glbPath)) return;

  await MeshoptDecoder.ready;
  await MeshoptEncoder.ready;
  await MeshoptSimplifier.ready;

  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({
      'meshopt.decoder': MeshoptDecoder,
      'meshopt.encoder': MeshoptEncoder,
    });

  const srcDoc = await io.read(glbPath);
  const usesMeshopt = srcDoc
    .getRoot()
    .listExtensionsUsed()
    .some((ext) => ext.extensionName === 'EXT_meshopt_compression');

  if (usesMeshopt && existsSync(lod0Path) && !FORCE) {
    console.log('[3D] Simone.glb already Meshopt-compressed & Simone-lod0.glb exists (skip).');
    return;
  }

  const beforeBytes = statSync(glbPath).size;

  // Build LOD0 (~7% triangles, 512px WebP texture, Meshopt-compressed)
  const lod0Doc = await io.read(glbPath);
  await lod0Doc.transform(
    weld(),
    simplify({ simplifier: MeshoptSimplifier, ratio: 0.07, error: 0.02 }),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 75 }),
    dedup(),
    prune(),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
  );
  await io.write(lod0Path, lod0Doc);
  const lod0Bytes = statSync(lod0Path).size;

  // Compress full-detail Simone.glb in-place via temp file if not already compressed
  if (!usesMeshopt || FORCE) {
    const tmpGlb = glbPath.replace(/\.glb$/i, '.tmp.glb');
    await srcDoc.transform(
      dedup(),
      prune(),
      meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
    );
    await io.write(tmpGlb, srcDoc);
    const compressedBytes = statSync(tmpGlb).size;
    if (compressedBytes < beforeBytes) {
      renameSync(tmpGlb, glbPath);
      console.log(
        `[3D] Simone.glb: ${fmtKb(beforeBytes)} -> ${fmtKb(compressedBytes)} | Simone-lod0.glb: ${fmtKb(lod0Bytes)}`,
      );
    } else {
      unlinkSync(tmpGlb);
      console.log(`[3D] Simone.glb kept (${fmtKb(beforeBytes)}) | Simone-lod0.glb: ${fmtKb(lod0Bytes)}`);
    }
  } else {
    console.log(`[3D] Simone-lod0.glb regenerated: ${fmtKb(lod0Bytes)}`);
  }
}

async function optimizeImages(files) {
  const imageFiles = files.filter((f) => /\.(png|jpe?g)$/i.test(f));
  let converted = 0;
  let savedBytes = 0;

  for (const srcPath of imageFiles) {
    const webpPath = srcPath.replace(/\.(png|jpe?g)$/i, '.webp');
    const srcStat = statSync(srcPath);
    if (!FORCE && existsSync(webpPath) && statSync(webpPath).mtimeMs >= srcStat.mtimeMs) {
      continue;
    }

    const img = sharp(srcPath).rotate();
    const meta = await img.metadata();
    const pipeline =
      meta.width && meta.width > 1400 ? img.resize({ width: 1400, withoutEnlargement: true }) : img;

    await pipeline.webp({ quality: 82, effort: 5 }).toFile(webpPath);
    const webpSize = statSync(webpPath).size;
    converted += 1;
    savedBytes += srcStat.size - webpSize;
  }

  console.log(
    `[Images] Generated ${converted} WebP sidecars (net size delta vs originals: ${fmtKb(savedBytes)}).`,
  );
}

function probeVideo(filePath) {
  const raw = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format_tags=comment:stream=codec_type,width,height', '-of', 'json', filePath],
    { encoding: 'utf8' },
  );
  const info = JSON.parse(raw);
  const videoStream = (info.streams ?? []).find((s) => s.codec_type === 'video');
  const hasAudio = (info.streams ?? []).some((s) => s.codec_type === 'audio');
  const comment = info.format?.tags?.comment ?? '';
  return {
    width: videoStream?.width ?? 0,
    height: videoStream?.height ?? 0,
    hasAudio,
    alreadyOptimized: comment === 'opt-v1',
  };
}

function optimizeVideos(files) {
  const mp4Files = files.filter((f) => /\.mp4$/i.test(f));

  for (const srcPath of mp4Files) {
    const posterPath = srcPath.replace(/\.mp4$/i, '.poster.webp');
    let srcStat = statSync(srcPath);
    const meta = probeVideo(srcPath);

    if (FORCE || !meta.alreadyOptimized || meta.hasAudio) {
      const isPortrait = meta.height > meta.width;
      const maxW = isPortrait ? 540 : 960;
      const tmpMp4 = `${srcPath}.tmp.mp4`;
      const beforeBytes = srcStat.size;

      execFileSync(
        'ffmpeg',
        [
          '-y',
          '-i',
          srcPath,
          '-an',
          '-vf',
          `scale='min(${maxW},iw)':-2`,
          '-c:v',
          'libx264',
          '-crf',
          '27',
          '-preset',
          'slow',
          '-pix_fmt',
          'yuv420p',
          '-movflags',
          '+faststart',
          '-metadata',
          'comment=opt-v1',
          tmpMp4,
        ],
        { stdio: 'ignore' },
      );

      const afterBytes = statSync(tmpMp4).size;
      if (afterBytes < beforeBytes || meta.hasAudio) {
        renameSync(tmpMp4, srcPath);
        srcStat = statSync(srcPath);
        console.log(`[Video] ${path.basename(srcPath)}: ${fmtKb(beforeBytes)} -> ${fmtKb(afterBytes)}`);
      } else {
        unlinkSync(tmpMp4);
        console.log(`[Video] ${path.basename(srcPath)}: kept original (${fmtKb(beforeBytes)})`);
      }
    }

    if (FORCE || !existsSync(posterPath) || statSync(posterPath).mtimeMs < srcStat.mtimeMs) {
      try {
        execFileSync(
          'ffmpeg',
          ['-y', '-ss', '0.5', '-i', srcPath, '-frames:v', '1', '-vf', "scale='min(960,iw)':-2", '-c:v', 'libwebp', '-q:v', '80', posterPath],
          { stdio: 'ignore' },
        );
      } catch {
        // Fallback to first frame for very short clips
        execFileSync(
          'ffmpeg',
          ['-y', '-i', srcPath, '-frames:v', '1', '-vf', "scale='min(960,iw)':-2", '-c:v', 'libwebp', '-q:v', '80', posterPath],
          { stdio: 'ignore' },
        );
      }
      if (!existsSync(posterPath) || statSync(posterPath).size === 0) {
        execFileSync(
          'ffmpeg',
          ['-y', '-i', srcPath, '-frames:v', '1', '-vf', "scale='min(960,iw)':-2", '-c:v', 'libwebp', '-q:v', '80', posterPath],
          { stdio: 'ignore' },
        );
      }
      console.log(`[Video Poster] ${path.basename(posterPath)} (${fmtKb(statSync(posterPath).size)})`);
    }
  }
}

async function main() {
  const files = walkFiles(MEDIA_DIR);
  await optimizeGlb();
  await optimizeImages(files);
  optimizeVideos(files);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
