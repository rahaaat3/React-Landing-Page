import React from 'react'
import logo from'../assets/react.svg'



const Navbar = () => {
  return (
    <nav  className='flex justify-between items-center bg-gray-800 p-4'>
  
        <div className='animate-spin' style={{animationDuration: '6s'}}>
          <img src={logo} alt="" />
        </div>
       <div>
  <ul className="flex gap-8 text-white mx-auto">
    {/* <!-- Home --> */}
    <li><a href="#" className="hover:text-green-600">Home</a></li>

    {/* <!-- Products --> */}
    <li className="relative group">
      <a href="#" className="hover:text-green-600">Products</a>
      <ul className="absolute hidden group-hover:block bg-gray-800 mt-2 rounded-md p-2 space-y-1 text-sm w-40">
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">React T-Shirt</a></li>
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Tailwind Hat</a></li>
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Dark Mode Hoodie</a></li>
      </ul>
    </li>

    {/* <!-- Services --> */}
    <li className="relative group">
      <a href="#" className="hover:text-green-600">Services</a>
      <ul className="absolute hidden group-hover:block bg-gray-800 mt-2 rounded-md p-2 space-y-1 text-sm w-40">
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Web Development</a></li>
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">UI/UX Design</a></li>
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">SEO Optimization</a></li>
      </ul>
    </li>

    {/* <!-- Contact --> */}
    <li className="relative group">
      <a href="#" className="hover:text-green-600">Contact</a>
      <ul className="absolute hidden group-hover:block bg-gray-800 mt-2 rounded-md p-2 space-y-1 text-sm w-40">
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Email Us</a></li>
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Live Chat</a></li>
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Office Location</a></li>
      </ul>
    </li>

    {/* <!-- About --> */}
    <li className="relative group">
      <a href="#" className="hover:text-green-600">About</a>
      <ul className="absolute hidden group-hover:block bg-gray-800 mt-2 rounded-md p-2 space-y-1 text-sm w-40">
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Our Team</a></li>
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Our Story</a></li>
        <li><a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Careers</a></li>
      </ul>
    </li>
  </ul>
</div>


        <div className='bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-white hover:text-black transition duration-400'>
          <button><a href="">Sign Up</a></button>
         </div>
    </nav>


)

  



}

export default Navbar