import React from 'react'
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion } from "motion/react"
import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";


function Step3Report({ report }) {

  const navigate = useNavigate();
  if (!report) {
    return (
      <div className='min-h-screen flex items-center justify-center '>
        <p className='text-2xl font-semibold text-gray-600'>Generating Report Please Wait...</p>
      </div>
    )
  }

  const {
    finalScore = 0,
    avgConfidence: confidence = 0,
    avgCommunication: communication = 0,
    avgCorrectness: correctness = 0,
    questionWiseScore = []
  } = report;

  const questionScoreData = questionWiseScore.map((item, index) => {
    return {
      name: `Question ${index + 1}`,
      score: item.score || 0
    }
  })

  const skills = [
    { label: "Confidence", value: confidence },
    { label: "Communication", value: communication },
    { label: "Correctness", value: correctness }
  ];

  let performanceText = "";
  let shortTagLine = "";

  if (finalScore >= 7) {
    performanceText = "You are doing well and ready for the next step";
    shortTagLine = "You are doing well";
  }
  else if (finalScore >= 4) {
    performanceText = "You can do better and ready for the next step";
    shortTagLine = "You can do better";
  }
  else {
    performanceText = "You need to improve Work on your skills and ready for the next step";
    shortTagLine = "You need to improve";
  }

  const score = finalScore;
  const percentage = ((score / 10) * 100).toFixed(0);

const downloadPDF = () => {
  const doc = new jsPDF("p", "mm", "a4");

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  let currentY = 25;

  // ================= TITLE =================
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(34, 197, 94);
  doc.text("AI Interview Performance Report", pageWidth / 2, currentY, {
    align: "center",
  });

  currentY += 5;

  // underline
  doc.setDrawColor(34, 197, 94);
  doc.line(margin, currentY + 2, pageWidth - margin, currentY + 2);

  currentY += 15;

  // ================= FINAL SCORE BOX =================
  doc.setFillColor(240, 253, 244);
  doc.roundedRect(margin, currentY, contentWidth, 20, 4, 4, "F");

  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text(
    `Final Score: ${finalScore}/10`,
    pageWidth / 2,
    currentY + 12,
    { align: "center" }
  );

  currentY += 30;

  // ================= SKILLS BOX =================
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(margin, currentY, contentWidth, 30, 4, 4, "F");

  doc.setFontSize(12);

  doc.text(`Confidence: ${confidence}`, margin + 10, currentY + 10);
  doc.text(`Communication: ${communication}`, margin + 10, currentY + 18);
  doc.text(`Correctness: ${correctness}`, margin + 10, currentY + 26);

  currentY += 45;

  // ================= ADVICE =================
  let advice = "";

  if (finalScore >= 8) {
    advice =
      "Excellent performance. Maintain confidence and structure. Continue refining clarity and supporting answers with strong real-world examples.";
  } else if (finalScore >= 5) {
    advice =
      "Good foundation shown. Improve clarity and structure. Practice delivering concise, confident answers with stronger supporting examples.";
  } else {
    advice =
      "Significant improvement required. Focus on structured thinking, clarity, and confident delivery. Practice answering aloud regularly.";
  }

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(220);
  doc.roundedRect(margin, currentY, contentWidth, 35, 4, 4);

  doc.setFont("helvetica", "bold");
  doc.text("Professional Advice", margin + 10, currentY + 10);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  const splitAdvice = doc.splitTextToSize(advice, contentWidth - 20);
  doc.text(splitAdvice, margin + 10, currentY + 20);

  currentY += 50;

  // ================= QUESTION TABLE =================
  autoTable(doc, {
  startY: currentY,
  margin: { left: margin, right: margin },
  head: [["#", "Question", "Score", "Feedback"]],
  body: questionWiseScore.map((q, i) => [
    `${i + 1}`,
    q.question,
    `${q.score}/10`,
    q.feedback,
  ]),
  styles: {
    fontSize: 9,
    cellPadding: 5,
    valign: "top",
  },
  headStyles: {
    fillColor: [34, 197, 94],
    textColor: 255,
    halign: "center",
  },
  columnStyles: {
    0: { cellWidth: 10, halign: "center" }, // index
    1: { cellWidth: 55 }, // question
    2: { cellWidth: 20, halign: "center" }, // score
    3: { cellWidth: "auto" }, // feedback
  },
  alternateRowStyles: {
    fillColor: [249, 250, 251],
  },
});


  doc.save("AI_Interview_Report.pdf");
};






  return (
    <div className='min-h-screen bg-linear-to-br from-gray-50 to-green-50  px-4 ssm:px-6 lg:px-10 py-8'>
      <div className='mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div className='md:mb-10 w-full flex items-start gap-4 flex-wrap'>
          <button
            onClick={() => navigate("/history")}
            className='mt-1 p-3 rounded-full bg-white shadow hover:shadow-md transition'>
            <FaArrowLeft className='text-gray-600' />
          </button>
          <div>
            <h1 className='text-3xl font-semibold text-gray-700 flex-nowrap'>Interview Analytics Dashbaord</h1>
            <p className='text-gray-500 text-sm mt-2'>Report Generated By AI Powered</p>
          </div>
        </div>

        <button
        onClick={downloadPDF}
         className='bg-emerald-600 text-nowrap hover:bg-emerald-700 text-white py-3 lg:px-6 rounded-xl shadow-md transition-all duration-300 font-semibold text-sm sm:text-base'>
          Download Pdf
        </button>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8'>
        <div className='space-y-6' >
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05 }}
            className='bg-white rounded-2xl shadow-md p-6 sm:p-8 text-center'>

            <h3 className='text-xl font-semibold text-gray-700'>Final Score</h3>
            <div className="relative w-20 h-20 sm:w-25 sm:h-25 mx-auto">
              <CircularProgressbar value={percentage} text={`${score}/10`}
                styles={buildStyles({
                  textSize: "18px",
                  pathColor: "#10b981",
                  textColor: "#ef4444",
                  trailColor: "#e5e7eb"
                })}

              />
            </div>
            {/* <p className='text-gray-500 text-sm mt-2'>Out of 10</p> */}
            <div className='mt-4'>
              <p className='text-gray-500 text-sm mt-2 font-bold'>{shortTagLine}</p>
              <p className='text-gray-500 text-sm mt-2'>{performanceText}</p>
            </div>



          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05 }}
            className='bg-white rounded-2xl sm:rounded-2xl shadow-lg p-6 sm:p-8' >

            <h3 className='text-xl font-semibold text-gray-700'>Skills Report</h3>

            <div className='space-y-5'>
              {
                skills.map((skill, index) => (
                  <div key={index}>
                    <div

                      className='flex items-center justify-between'>
                      <span className='text-gray-500'>{skill.label}</span>
                      <span className='text-gray-500'>{skill.value}</span>

                    </div>
                    <div className='bg-gray-200 h-2 sm:h-3 rounded-full'>
                      <div className='bg-green-500 h-full rounded-full ' style={{ width: `${skill.value * 10}%` }}></div>
                    </div>
                  </div>

                ))
              }
            </div>


          </motion.div>

        </div>

        <div className='lg:col-span-2 space-y-6'>
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05 }}
            className='bg-white rounded-2xl shadow-lg p-6 sm:p-8'
          >
            <h3 className='text-xl font-semibold text-gray-700'>Interview Report</h3>
            <div className='h-64 sm:h-72'>

              <ResponsiveContainer width="100%" height="100%">

                <AreaChart data={questionScoreData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis domain={[0, 10]} />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#22c55e"
                    fill="#bbf7d0"
                    strokeWidth={3}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05 }}
            className='bg-white rounded-2xl shadow-lg p-6 sm:p-8'
          >
            <h3 className='text-xl font-semibold text-gray-700'>Interview Feedback</h3>
            <div className='space-y-6'>
              {questionWiseScore.map((question, index) => (
                <div key={index} className='bg-gray-50 p-4 sm:p-6 roundex-xl sm:rounded-2xl border border-gray-200 mt-4'>

                  <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4'>
                    <div>
                      <p className='text-xs text-gray-600'>
                        Question{index + 1}
                      </p>
                      <p className='font-semibold text-gray-800 sm:text-base leading-relaxed'>
                        {question.question || "Question Not Found"}
                      </p>

                      </div>
                      <div className='bg-green-100 text-green-600 px-3 py-1 rounded-full font-bold text-xs sm:text-sm w-fit'>
                        {question.score}/10


                        </div>
                    </div>
                    <div className='bg-green-50 border border-green-200 p-4 rounded-lg'>
                      <p className='text-xs text-green-600'>AI Feedback</p>
                      <p className=' text-gray-800 sm:text-sm leading-relaxed'>
                        {question.feedback || "No Feedback Found"}
                      </p>


                      </div>

                  </div>

              ))}

            </div>
           

          </motion.div>

        </div>


      </div>

    </div>
  )
}

export default Step3Report
