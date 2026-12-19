import * as __dep0 from "axios";
import * as __dep1 from "node:fs";
import * as __dep2 from "node:path";
import * as __dep3 from "node:os";
import * as __dep4 from "node:crypto";
import * as __dep5 from "fluent-ffmpeg";
import * as __dep6 from "@ffmpeg-installer/ffmpeg";
const axios = (__dep0.default ?? __dep0);
const fs = (__dep1.default ?? __dep1);
const path = (__dep2.default ?? __dep2);
const { tmpdir } = (__dep3.default ?? __dep3);
const Crypto = (__dep4.default ?? __dep4);
const ffmpeg = (__dep5.default ?? __dep5);
const ffmpegPath = (__dep6.default ?? __dep6).path;

ffmpeg.setFfmpegPath(ffmpegPath);

/**
 * Fetch a GIF from a given API URL.
 * @param {string} url - The API endpoint to fetch the GIF.
 * @returns {Promise<Buffer>} - The GIF buffer.
 */
async function fetchGif(url) {
    try {
        const response = await axios.get(url, { responseType: 'arraybuffer' });
        return response.data;
    } catch (error) {
        console.error("❌ Error fetching GIF:", error);
        throw new Error("Could not fetch GIF.");
    }
}

/**
 * Converts a GIF buffer to a video buffer.
 * @param {Buffer} gifBuffer - The GIF buffer.
 * @returns {Promise<Buffer>} - The MP4 video buffer.
 */
async function gifToVideo(gifBuffer) {
    const filename = Crypto.randomBytes(6).toString('hex');
    const gifPath = path.join(tmpdir(), `${filename}.gif`);
    const mp4Path = path.join(tmpdir(), `${filename}.mp4`);

    fs.writeFileSync(gifPath, gifBuffer);

    await new Promise((resolve, reject) => {
        ffmpeg(gifPath)
            .outputOptions([
                "-movflags faststart",
                "-pix_fmt yuv420p",
                "-vf scale=trunc(iw/2)*2:trunc(ih/2)*2"
            ])
            .on("error", (err) => {
                console.error("❌ ffmpeg conversion error:", err);
                reject(new Error("Could not process GIF to video."));
            })
            .on("end", resolve)
            .save(mp4Path);
    });

    const videoBuffer = fs.readFileSync(mp4Path);
    fs.unlinkSync(gifPath);
    fs.unlinkSync(mp4Path);

    return videoBuffer;
}

export { fetchGif, gifToVideo };
export default { fetchGif, gifToVideo };;

