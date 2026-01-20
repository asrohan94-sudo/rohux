import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
        
    
  return (
   <footer class="px-6 md:px-16 lg:px-24 xl:px-32 mt-4 w-full bg-gray-100">
    <div class="flex flex-col md:flex-row items-start justify-center gap-10 py-10 border-b border-gray-500/30">
        
        <div class="max-w-96">
            <img src= {assets.logoDark} className='mb-4 h-8 md:h-9' alt="" />
            <p class="mt-6 text-sm text-gray-500">
                Dedicated to innovation and reliability, we turn ideas into meaningful digital experiences.
            </p>
            <div class="flex items-center gap-2 mt-3">
                <a href="#">
                    <img src={assets.instagramIcon} className='w-6' alt="" />
                </a>
                <a href="#">
                    <img src={assets.twitterIcon} className='w-6' alt="" />
                </a>
                <a href="#">
                    <img src={assets.linkendinIcon} className='w-6' alt="" />
                </a>
            </div>
        </div>

        <div class="w-1/2 flex flex-wrap md:flex-nowrap justify-between">
            <div>
                <h2 class="font-semibold text-gray-900 mb-5">RESOURCES</h2>
                <ul class="text-sm text-gray-500 space-y-2 list-none">
                    <li><a href="#">Documentation</a></li>
                    <li><a href="#">Tutorials</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Community</a></li>
                </ul>
            </div>
            <div>
                <h2 class="font-playfair text-gray-900 mb-5">COMPANY</h2>
                <div class="text-sm text-gray-500 space-y-2 list-none">
                    <li><a href="#">About</a></li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Terms</a></li>
                </div>
            </div>
        </div>

    </div>
    <p class="py-4 text-center text-xs md:text-sm text-gray-500">
         © {new Date().getFullYear()}  All Right Reserved.
    </p>
</footer>
  )
}

export default Footer
