import Tokonemics from "../assets/images/tokenomics.png"
import Card from "../components/Card";

const cards = [
  {
    img: "max-supply.gif",
    title: "Max Supply",
    desc: "1.000.000.000",
  },
  {
    img: "tax.gif",
    title: "Tax",
    desc: "0%",
  },
  {
    img: "burn.gif",
    title: "Liquidity",
    desc: "Burnt",
  },
  {
    img: "solana.gif",
    title: "Network",
    desc: "Solana",
  },
];


export default function Tokenomics() {
    return (
        <div className='flex flex-col items-center justify-center gap-6 px-4 py-6'>
            <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
                <img
                    src={Tokonemics}
                    alt="About Pokejak"
                    className="w-full h-auto object-contain rounded-md shadow-sm"
                />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-flow-col gap-5 gap-y-20 justify-center justify-items-center">
                {cards.map((card, idx) => (
                    <div key={idx} className="shrink-0">
                        <Card {...card} />
                    </div>
                ))}
            </div>
        </div>
    )
}
