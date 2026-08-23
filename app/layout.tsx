import type {Metadata} from "next";import "./globals.css";
export const metadata:Metadata={title:"VitaForge | دستیار شخصی کاهش وزن",description:"کاهش وزن، تغذیه و پایش تغییرات بدن به‌صورت محلی",manifest:"/manifest.json"};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fa" dir="rtl"><body>{children}</body></html>}
