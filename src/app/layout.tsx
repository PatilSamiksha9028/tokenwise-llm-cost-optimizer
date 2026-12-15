import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"TokenWise — LLM Cost Optimizer",description:"Estimate and reduce your LLM API spend with transparent, explainable calculations."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
