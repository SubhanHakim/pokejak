import { useState } from "react";
import pokejak from "../assets/images/fontbolt.png"
import cardPokejak from "../assets/images/Card.jpeg"
import { FaXTwitter } from "react-icons/fa6";
import { CiGlobe } from "react-icons/ci";

export default function HeroSection() {
    const contractAddress = "Coming Soon!"
    const [copied, setCopied] = useState(false);

    function shorten(addr: string) {
        if (!addr) return ""
        return addr.length > 12 ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : addr
    }

    async function copyToClipboard(text: string) {
        try {
            await navigator.clipboard.writeText(text)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
        } catch {
            // fallback sederhana
            const el = document.createElement("textarea")
            el.value = text
            document.body.appendChild(el)
            el.select()
            document.execCommand("copy")
            document.body.removeChild(el)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
        }
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 gap-8">
            <img src={pokejak} alt="Pokejak Logo" />
            <div className="flex items-center gap-6">
                <FaXTwitter size={42} color="#222" />
                <CiGlobe size={42} color="#222" />
            </div>
            <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-sm">
                <div className="flex items-center gap-16">
                    <div className="text-sm font-medium text-[#222] select-all">
                        {shorten(contractAddress)}
                    </div>
                    <button
                        onClick={() => copyToClipboard(contractAddress)}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-500 hover:bg-gray-600 text-sm text-gray-100 transition"
                        aria-label="Copy contract address"
                        title={copied ? "Copied!" : "Copy full address"}
                    >
                        {copied ? (
                            <span className="text-green-300">Copied</span>
                        ) : (
                            <span>Copy</span>
                        )}
                    </button>
                </div>
            </div>
            <div className="w-100 rounded-2xl">
                <img src={cardPokejak} alt="Card Pokejak" className="rounded-2xl" />
            </div>
        </div>
    )
}
