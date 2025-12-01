import aboutImage from "../assets/images/fontboltabout.png"
import SplitText from "../components/SplitText"

export default function About() {
    const handleAnimationComplete = () => {
        console.log('All letters have animated!');
    };
    return (
        <div className="flex flex-col items-center justify-center gap-6 px-4 py-6">
            <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
                <img
                    src={aboutImage}
                    alt="About Pokejak"
                    className="w-full h-auto object-contain rounded-md shadow-sm"
                />
            </div>

            <div className="w-full max-w-3xl">
                <SplitText
                    text='Pokejak is the symbol of the modern crypto overthinker the one who
                    thinks too much, sleeps too little, and places too many hopes on
                    green candles. Inspired by the Wojak meme and classic trading cards,
                    Pokejak isn’t just a character he represents the emotional state of
                    every trader stuck between “to the moon” and “it’s over.”'
                    className="text-base sm:text-lg md:text-xl text-[#222] dark:text-[#222] leading-relaxed text-center sm:text-left max-w-prose mx-auto font-bold"
                    delay={50}
                    duration={0.6}
                    ease="power3.out"
                    splitType="chars"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="center"
                    onLetterAnimationComplete={handleAnimationComplete}
                />
            </div>
        </div>
    )
}
