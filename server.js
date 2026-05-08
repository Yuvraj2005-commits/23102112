import dotenv from 'dotenv';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

import app from './src/app.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

dotenv.config({
    path: join(__dirname, '.env')
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});