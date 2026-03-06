import {
    MessageCircle,
    Search,
    Building2,
    FileCheck,
    Handshake
} from "lucide-react";

function Process() {
    const steps = [
        {
            icon: MessageCircle,
            title: "Consultation and needs analysis",
            desc: "Consultation and needs analysis. At this stage, we determine what type of real estate you need.",
        },
        {
            icon: Search,
            title: "Search and selection of properties",
            desc: "We offer only verified properties that match your budget and goals.",
        },
        {
            icon: Building2,
            title: "Viewing and evaluation of real estate",
            desc: "We organize property viewings and provide complete information about the property.",
        },
        {
            icon: FileCheck,
            title: "Verification and preparation of documents",
            desc: "We conduct a comprehensive check of all documents and property rights.",
        },
        {
            icon: Handshake,
            title: "Transaction support",
            desc: "We provide support in concluding the contract and accompany you through all stages.",
        },
    ];

    return (
        <section className="w-full py-12 lg:py-3 lg:pb-12 lg:px-6">
            <div className="w-full px-6 grid lg:grid-cols-2 items-center">

                {/* Left */}
                <div>

                    {/* Heading + Circle */}
                    <div className="flex items-center justify-between lg:block">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900">
                                How we work
                            </h2>
                            <p className="text-gray-500 mt-4 max-w-sm">
                                We have made the process of working with us as simple and transparent as possible.
                            </p>
                        </div>
                        <div className="bg-[#80A9C6] text-white w-28 h-28 lg:w-36 lg:h-36 rounded-full flex items-center justify-center text-center text-sm font-medium p-4 lg:hidden">
                            Free Consultation
                        </div>
                    </div>



                    {/* Image */}
                    <div className="relative mt-10 w-full max-w-md">
                        <img
                            src="/c2.jpg"
                            className="rounded-3xl w-full h-[520px] hidden lg:block object-cover"
                            alt=""
                        />

                        {/* Circle for desktop */}
                        <div className="absolute top-[-3.75rem] right-[-40px] bg-[#80A9C6] text-white w-36 h-36 rounded-full lg:flex hidden items-center justify-center text-center text-sm font-medium p-4">
                            Free Consultation
                        </div>
                    </div>
                </div>

                {/* Right */}
                <div className="flex flex-col divide-y">
                    {steps.map((step, i) => {
                        const Icon = step.icon;

                        return (
                            <div key={i} className="flex gap-4 py-6">
                                <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center shrink-0">
                                    <Icon size={18} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

export default Process;