import React from 'react';
import { motion } from 'motion/react';
import { FaCloud, FaSun, FaBoxOpen } from 'react-icons/fa';

const MainLoader = () => {
  return (
    <div className="fixed inset-0 -z-10 flex h-screen w-screen flex-col items-center justify-center overflow-hidden select-none">

          {/* Center Truck Scene (No Card) */}
      <div className="relative flex h-[130px] w-[280px] flex-col items-center justify-end overflow-hidden">

        {/* Truck Body */}
        <motion.div
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 mb-[6px] w-[140px]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 198 93"
            className="h-auto w-full drop-shadow-sm"
          >
            <path
              strokeWidth="3"
              stroke="#282828"
              fill="#F83D3D"
              d="M135 22.5H177.264C178.295 22.5 179.22 23.133 179.594 24.0939L192.33 56.8443C192.442 57.1332 192.5 57.4404 192.5 57.7504V89C192.5 90.3807 191.381 91.5 190 91.5H135C133.619 91.5 132.5 90.3807 132.5 89V25C132.5 23.6193 133.619 22.5 135 22.5Z"
            />
            <path
              strokeWidth="3"
              stroke="#282828"
              fill="#94a3b8"
              d="M146 33.5H181.741C182.779 33.5 183.709 34.1415 184.078 35.112L190.538 52.112C191.16 53.748 189.951 55.5 188.201 55.5H146C144.619 55.5 143.5 54.3807 143.5 53V36C143.5 34.6193 144.619 33.5 146 33.5Z"
            />
            <path
              strokeWidth="2"
              stroke="#282828"
              fill="#282828"
              d="M150 65C150 65.39 149.763 65.8656 149.127 66.2893C148.499 66.7083 147.573 67 146.5 67C145.427 67 144.501 66.7083 143.873 66.2893C143.237 65.8656 143 65.39 143 65C143 64.61 143.237 64.1344 143.873 63.7107C144.501 63.2917 145.427 63 146.5 63C147.573 63 148.499 63.2917 149.127 63.7107C149.763 64.1344 150 64.61 150 65Z"
            />
            <rect
              strokeWidth="2"
              stroke="#282828"
              fill="#FFFCAB"
              rx="1"
              height="7"
              width="5"
              y="63"
              x="187"
            />
            <rect
              strokeWidth="2"
              stroke="#282828"
              fill="#282828"
              rx="1"
              height="11"
              width="4"
              y="81"
              x="193"
            />
            <rect
              strokeWidth="3"
              stroke="#282828"
              fill="#ffffff"
              rx="2.5"
              height="90"
              width="121"
              y="1.5"
              x="6.5"
            />
            <rect
              strokeWidth="2"
              stroke="#282828"
              fill="#DFDFDF"
              rx="2"
              height="4"
              width="6"
              y="84"
              x="1"
            />
          </svg>
        </motion.div>

        {/* Truck Tires */}
        <div className="absolute bottom-0 z-10 flex w-[140px] items-center justify-between pr-[10px] pl-[16px]">
          {[0, 1].map((tire) => (
            <motion.svg
              key={tire}
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 30 30"
              className="w-[26px]"
            >
              <circle
                strokeWidth="3"
                stroke="#282828"
                fill="#282828"
                r="13.5"
                cy="15"
                cx="15"
              />
              <circle fill="#DFDFDF" r="7" cy="15" cx="15" />
            </motion.svg>
          ))}
        </div>

        {/* Animated Road */}
        <div className="relative bottom-0 h-[2px] w-full self-end rounded-full bg-slate-300">
          <motion.span
            initial={{ x: 0 }}
            animate={{ x: -350 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 -right-[30%] h-full w-8 rounded-full bg-slate-500"
          />
          <motion.span
            initial={{ x: 0 }}
            animate={{ x: -350 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear', delay: 0.7 }}
            className="absolute top-0 -right-[60%] h-full w-5 rounded-full bg-slate-400"
          />
        </div>

        {/* Animated Lamp Post */}
        <motion.svg
          initial={{ x: 0 }}
          animate={{ x: -420 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
          viewBox="0 0 453.459 453.459"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -right-[45%] bottom-0 z-0 h-[105px] fill-slate-400/80"
        >
          <path d="M252.882,0c-37.781,0-68.686,29.953-70.245,67.358h-6.917v8.954c-26.109,2.163-45.463,10.011-45.463,19.366h9.993c-1.65,5.146-2.507,10.54-2.507,16.017c0,28.956,23.558,52.514,52.514,52.514c28.956,0,52.514-23.558,52.514-52.514c0-5.478-0.856-10.872-2.506-16.017h9.992c0-9.354-19.352-17.204-45.463-19.366v-8.954h-6.149C200.189,38.779,223.924,16,252.882,16c29.952,0,54.32,24.368,54.32,54.32c0,28.774-11.078,37.009-25.105,47.437c-17.444,12.968-37.216,27.667-37.216,78.884v113.914h-0.797c-5.068,0-9.174,4.108-9.174,9.177c0,2.844,1.293,5.383,3.321,7.066c-3.432,27.933-26.851,95.744-8.226,115.459v11.202h45.75v-11.202c18.625-19.715-4.794-87.527-8.227-115.459c2.029-1.683,3.322-4.223,3.322-7.066c0-5.068-4.107-9.177-9.176-9.177h-0.795V196.641c0-43.174,14.942-54.283,30.762-66.043c14.793-10.997,31.559-23.461,31.559-60.277C323.202,31.545,291.656,0,252.882,0z M232.77,111.694c0,23.442-19.071,42.514-42.514,42.514c-23.442,0-42.514-19.072-42.514-42.514c0-5.531,1.078-10.957,3.141-16.017h78.747C231.693,100.736,232.77,106.162,232.77,111.694z" />
        </motion.svg>
      </div>

      {/* Minimal Status Indicator & Progress Bar */}
      <div className="mt-6 flex flex-col items-center gap-2.5">
        <div className="flex items-center gap-2 text-slate-700">
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-red-500"
          >
            <FaBoxOpen className="h-4 w-4" />
          </motion.span>
          <span className="text-xs font-semibold tracking-[0.2em] uppercase">
            On The Way...
          </span>
        </div>

        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '250%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-2/5 rounded-full bg-gradient-to-r from-red-500 via-orange-400 to-red-500"
          />
        </div>
      </div>

    </div>
  );
};

export default MainLoader;
