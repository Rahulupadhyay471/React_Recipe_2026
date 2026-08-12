import React from 'react'

import { Globe } from 'lucide-react'
import { Link } from 'react-router-dom';

const Cuisine = ({ filterByArea }) => {
  const featuredAreas = [
    "Australian",
    "British",
    "Canadian",
    "Chinese",
    "India",
    "Italian",
    "Japanese",
    "France",
    "Malaysia",
    "Mexican",
    "Russian",
    "Spain",
    "Thai",
  ];

  return (<>
    <div className='bg-gray-900/80 border-b border-gray-800 shadow-inner shadow-black/20'>
      <div className=' max-w-8xl mx-auto p-1 g:px-8 overflow-x-auto scrollbar-hide'>

        <div className='flex space-x-4 py-3 items-center'>
          <div className='flex items-center text-lg font-bold text-yellow-400 whitespace-nowrap'>
            <Globe className='w-5 h-5 m-2' />Global Cuisines:
          </div>
          {featuredAreas.map((area) =>
            <Link
              to={`search/${area}`}
              onClick={() => filterByArea(area)}
              key={area} className='cursor-pointer text-gray-200 text-sm whitespace-nowrap font-medium hover:text-white transition duration-200 py-1.5 px-4 rounded-full bg-gray-800 border-gray-700 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-800/50 transform hover:scale-[1.05]'>
              {area}
            </Link>)}
        </div>

      </div>

    </div>
  </>
  )
}

export default Cuisine
