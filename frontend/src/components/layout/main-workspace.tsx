import { Outlet } from "react-router-dom"
import { motion } from "framer-motion"

import { motionPresets } from "@/lib/motion"

export function MainWorkspace() {
  return (
    <motion.main
      {...motionPresets.fadeIn}
      className="flex min-w-0 flex-1 flex-col bg-workspace"
    >
      <div className="flex flex-1 flex-col overflow-auto px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
        <Outlet />
      </div>
    </motion.main>
  )
}
