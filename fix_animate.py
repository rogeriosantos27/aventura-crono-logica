import re

with open('src/components/RPGBattle.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace(
    '<div className="flex flex-col h-full justify-center gap-4 animate-in fade-in zoom-in duration-300">',
    '<motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col h-full justify-center gap-4">'
).replace(
    '<div className="flex flex-col h-full items-center justify-center animate-in slide-in-from-right duration-300">',
    '<motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col h-full items-center justify-center w-full">'
)

content = content.replace(
    '</PixelCard>',
    '</motion.div>\n        </PixelCard>'
)

# Wait, the replace string won't perfectly close motion.div instead of div. Let's be more precise.
