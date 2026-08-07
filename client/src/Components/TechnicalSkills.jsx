import React from "react";
import { TECHNICAL_SKILLS } from "../assets";
import { motion } from "framer-motion";

export const TechnicalSkills = () => {
  return (
    <>
      <div className="border-b pb-4 border-neutral-900">
        <h1 className="my-20 text-center text-4xl">
          Technical <span className="text-neutral-500">Skills</span>
        </h1>
        <div className="flex flex-wrap">
          <div className="w-full lg:p-6">
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.5 }}
              className="w-full">
              <div className="flex justify-center lg:justify-start">
                <p className="font-light tracking-tighter">{TECHNICAL_SKILLS}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};
