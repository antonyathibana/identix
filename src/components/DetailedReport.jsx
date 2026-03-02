import { useRef } from "react";
import { motion } from "framer-motion";
import { Download, AlertTriangle, FileText, Server } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const DetailedReport = ({ data, target }) => {
    const reportRef = useRef();

    const handleDownloadPDF = async () => {
        const element = reportRef.current;
        const canvas = await html2canvas(element, { scale: 2, backgroundColor: "#0a0a0a" });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(`IDENTIX_REPORT_${target}.pdf`);
    };

    return (
        <div className="max-w-4xl mx-auto mt-10 pb-20">
            <div className="flex justify-end mb-4">
                <button
                    onClick={handleDownloadPDF}
                    className="bg-neon text-black font-bold px-4 py-2 rounded flex items-center gap-2 hover:bg-green-400 transition-colors"
                >
                    <Download className="w-4 h-4" /> Download PDF Report
                </button>
            </div>

            <div ref={reportRef} className="bg-black p-8 rounded-xl border border-gray-800 text-white shadow-2xl">
                <div className="border-b border-gray-700 pb-6 mb-6 flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-1">IDENTIX <span className="text-neon">REPORT</span></h1>
                        <p className="text-gray-400 font-mono text-xs">CONFIDENTIAL // EYE ONLY</p>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-500 text-xs">TARGET IDENTITY</p>
                        <p className="text-xl font-mono text-white">{target}</p>
                        <p className="text-gray-500 text-xs mt-1">DATE: {new Date().toLocaleDateString()}</p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-6 mb-8">
                    <div className="bg-gray-900 p-4 rounded border border-gray-800 text-center">
                        <p className="text-gray-400 text-xs mb-1">RISK SCORE</p>
                        <p className={`text-4xl font-bold ${data.riskLevel === 'HIGH' ? 'text-red-500' : 'text-yellow-500'}`}>
                            {data.score}/100
                        </p>
                    </div>
                    <div className="bg-gray-900 p-4 rounded border border-gray-800 text-center">
                        <p className="text-gray-400 text-xs mb-1">TOTAL BREACHES</p>
                        <p className="text-4xl font-bold text-white">{data.breaches.length}</p>
                    </div>
                    <div className="bg-gray-900 p-4 rounded border border-gray-800 text-center">
                        <p className="text-gray-400 text-xs mb-1">STATUS</p>
                        <p className={`text-2xl font-bold mt-2 ${data.riskLevel === 'HIGH' ? 'text-red-500' : 'text-yellow-500'}`}>
                            {data.riskLevel}
                        </p>
                    </div>
                </div>

                <h3 className="text-neon font-mono text-lg mb-4 border-b border-gray-800 pb-2 flex items-center gap-2">
                    <Server className="w-4 h-4" /> KNOWN BREACH EVENTS
                </h3>

                <div className="space-y-4 mb-8">
                    {data.breaches.map((breach, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row gap-4 p-4 bg-gray-900/50 rounded border-l-2 border-red-500">
                            <div className="md:w-1/4">
                                <p className="text-white font-bold">{breach.name}</p>
                                <p className="text-gray-500 text-xs">{breach.date}</p>
                            </div>
                            <div className="flex-1">
                                <p className="text-gray-400 text-sm mb-2">Compromised Data:</p>
                                <div className="flex flex-wrap gap-2">
                                    {breach.data.map((item, i) => (
                                        <span key={i} className="text-xs bg-red-900/30 text-red-400 px-2 py-1 rounded border border-red-900/50">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}

                    {data.breaches.length === 0 && (
                        <p className="text-gray-500 italic text-center py-8">No public breach records found for this identity.</p>
                    )}
                </div>

                <div className="mt-8 text-center text-gray-600 text-xs border-t border-gray-800 pt-4">
                    <p>Generated by IDENTIX Privacy Awareness System. This report is a simulation.</p>
                </div>
            </div>
        </div>
    );
};

export default DetailedReport;
