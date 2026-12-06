// Built at deploy time: one zip holding the Project brief sources, for use as context in an AI tool.
// Entries are stored uncompressed, so no zip dependency is needed for two small text files.
import { crc32 } from 'node:zlib';
import brief from '../../../course/project/brief.md?raw';
import context from '../../../course/project/context.md?raw';

// brief.md and context.md keep their names so the link between them still works
const files = [['project-brief/brief.md', brief], ['project-brief/context.md', context]];

const u16 = (...n: number[]) => Buffer.from(new Uint16Array(n).buffer);
const u32 = (...n: number[]) => Buffer.from(new Uint32Array(n).buffer);

export function GET() {
	const local: Buffer[] = [];
	const central: Buffer[] = [];
	let offset = 0;
	for (const [path, text] of files) {
		const name = Buffer.from(path);
		const data = Buffer.from(text);
		// version, flags, method (stored), time, date (1980-01-01), crc, sizes, name length, extra length
		const meta = Buffer.concat([u16(20, 0, 0, 0, 0x21), u32(crc32(data), data.length, data.length), u16(name.length, 0)]);
		central.push(Buffer.concat([u32(0x02014b50), u16(20), meta, u16(0, 0, 0), u32(0, offset), name]));
		local.push(u32(0x04034b50), meta, name, data);
		offset += 4 + meta.length + name.length + data.length;
	}
	const dir = Buffer.concat(central);
	const end = Buffer.concat([u32(0x06054b50), u16(0, 0, files.length, files.length), u32(dir.length, offset), u16(0)]);
	return new Response(Buffer.concat([...local, dir, end]), { headers: { 'Content-Type': 'application/zip' } });
}
