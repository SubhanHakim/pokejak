type CardProps = {
    img: string;
    title: string;
    desc: string;
};

export default function Card({ img, title, desc }: CardProps) {
    const src = img.startsWith("/") ? img : `/${img}`;

    return (
        <div className="group relative block h-80 sm:h-96 max-w-xs">
            <span className="absolute inset-0 bg-duis rounded-xl border-2 border-dashed border-black" />

            <div className="relative h-full transform rounded-xl border-2 border-black bg-white transition-transform -translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 overflow-hidden">
                <div className="h-full grid grid-rows-4">
                    <div className="row-span-3 flex justify-center items-center border-b-2 border-black">
                        <img
                            src={src}
                            alt={title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="py-3 text-center font-stopbuck">
                        <h2 className="text-2xl font-medium uppercase text-duis text-black">
                            {title}
                        </h2>
                        <p className="text-lg sm:text-2xl font-thin text-black">{desc}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}