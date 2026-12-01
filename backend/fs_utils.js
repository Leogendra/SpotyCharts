const fsp = require("fs/promises");
const path = require("path");


async function write_json_atomic(target, data) {
    await fsp.mkdir(path.dirname(target), { recursive: true });
    // avoid corrupted files if the process is killed while writing
    const tmp = `${target}.tmp`;
    await fsp.writeFile(tmp, JSON.stringify(data, null, 2));
    await fsp.rename(tmp, target);
}


module.exports = { write_json_atomic };