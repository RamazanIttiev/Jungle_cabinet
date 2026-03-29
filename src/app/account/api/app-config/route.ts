import fs from 'fs';
import { type NextRequest, NextResponse } from 'next/server';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const configId = searchParams.get('id');

      const filePath = path.join(process.cwd(), 'public', 'app-data.json');

      if (!fs.existsSync(filePath)) {
        return NextResponse.json({ error: 'Config not found' }, { status: 404 });
      }

      const fileContent = fs.readFileSync(filePath, 'utf-8');
    const configs = JSON.parse(fileContent);

    if (configId) {
      const config = configs[configId];
      if (!config) {
        return NextResponse.json({ error: 'Config not found' }, { status: 404 });
      }
      return NextResponse.json(config);
    }

    return NextResponse.json(configs);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
