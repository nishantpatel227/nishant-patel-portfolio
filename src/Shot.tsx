// A screenshot in two sizes, so phones download the small one
const full: Record<string, number> = { 'involeaf-dashboard.webp': 1920, 'involeaf-editor.webp': 1920, 'laperle.webp': 1440, 'akshar.webp': 1440 };
export default function Shot({ file, alt, sizes, now }: { file: string; alt: string; sizes: string; now?: boolean }) {
  return <img src={`./img/${file}`} srcSet={`./img/${file.replace('.webp', '-960.webp')} 960w, ./img/${file} ${full[file]}w`} sizes={sizes} alt={alt} loading={now ? 'eager' : 'lazy'} fetchPriority={now ? 'high' : 'auto'} decoding="async" />;
}
