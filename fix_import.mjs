import fs from 'fs';
let content = fs.readFileSync('components/home/ContactPreview.tsx', 'utf8');
content = content.replace("import { motion, AnimatePresence } from 'framer-motion'", "import { motion } from 'framer-motion'");
fs.writeFileSync('components/home/ContactPreview.tsx', content);
console.log('File updated successfully');