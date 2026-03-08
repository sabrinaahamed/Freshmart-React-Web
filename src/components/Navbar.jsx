import React, { useState } from 'react'
import logo from "../../public/logo.PNG"
import { BsCart3 } from 'react-icons/bs'
import { IoSearchOutline, IoMenuOutline, IoCloseOutline, IoLocationOutline, IoChevronDownOutline, IoChevronBackOutline } from 'react-icons/io5'
import Container from './Container'

const divisions = {
  'Dhaka': ['Dhaka', 'Gazipur', 'Narayanganj', 'Narsingdi', 'Manikganj', 'Munshiganj', 'Rajbari', 'Madaripur', 'Shariatpur', 'Faridpur', 'Gopalganj', 'Kishoreganj', 'Tangail', 'Mymensingh', 'Jamalpur', 'Sherpur', 'Netrokona'],
  'Chittagong': ['Chittagong', "Cox's Bazar", 'Comilla', 'Feni', 'Noakhali', 'Lakshmipur', 'Chandpur', 'Brahmanbaria', 'Khagrachhari', 'Rangamati', 'Bandarban'],
  'Rajshahi': ['Rajshahi', 'Bogura', 'Pabna', 'Sirajganj', 'Natore', 'Naogaon', 'Chapainawabganj', 'Joypurhat'],
  'Khulna': ['Khulna', 'Jessore', 'Satkhira', 'Bagerhat', 'Narail', 'Magura', 'Jhenaidah', 'Chuadanga', 'Kushtia', 'Meherpur'],
  'Sylhet': ['Sylhet', 'Moulvibazar', 'Habiganj', 'Sunamganj'],
  'Barishal': ['Barishal', 'Patuakhali', 'Bhola', 'Pirojpur', 'Jhalokati', 'Barguna'],
  'Rangpur': ['Rangpur', 'Dinajpur', 'Gaibandha', 'Kurigram', 'Lalmonirhat', 'Nilphamari', 'Panchagarh', 'Thakurgaon'],
  'Mymensingh': ['Mymensingh', 'Netrokona', 'Jamalpur', 'Sherpur'],
}

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [locationOpen, setLocationOpen] = useState(false)
  const [selectedDivision, setSelectedDivision] = useState(null)
  const [selectedLocation, setSelectedLocation] = useState('Bangladesh')

  const handleSelect = (district) => {
    setSelectedLocation(district)
    setLocationOpen(false)
    setSelectedDivision(null)
  }

  const closeLocation = () => {
    setLocationOpen(false)
    setSelectedDivision(null)
  }

  return (
    <div>
      <nav className='bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50'>
        <Container>
          <div className='flex justify-between items-center py-4'>

            {/* Left */}
            <div className='flex items-center gap-6 lg:gap-10'>
              <img src={logo} alt="logo" className='w-auto' />
              <ul className='hidden md:flex items-center gap-5 lg:gap-7'>
                <li><a href="/" className='text-gray-700 hover:text-green-500 text-sm font-medium transition-colors'>Home</a></li>
                <li><a href="/shop" className='text-gray-700 hover:text-green-500 text-sm font-medium transition-colors'>Shop</a></li>
                <li><a href="/categories" className='text-gray-700 hover:text-green-500 text-sm font-medium transition-colors'>Categories</a></li>
                <li><a href="/contact" className='text-gray-700 hover:text-green-500 text-sm font-medium transition-colors'>Contact</a></li>
              </ul>
            </div>

            {/* Right */}
            <div className='flex items-center gap-3'>

              {/* Search - hidden on mobile */}
              <div className='hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 gap-2'>
                <IoSearchOutline className='text-gray-400' />
                <input type="text" placeholder='Search fresh groceries...' className='bg-transparent text-sm outline-none w-32 lg:w-44 placeholder-gray-400' />
              </div>

              {/* Location Button */}
              <div className='relative'>
                <button
                  onClick={() => setLocationOpen(!locationOpen)}
                  className='flex items-center gap-1 text-sm text-gray-600 hover:text-green-500 transition-colors'
                >
                  <IoLocationOutline className='text-green-500 text-base flex-shrink-0' />
                  <span className='hidden sm:inline max-w-[90px] truncate'>{selectedLocation}</span>
                  <IoChevronDownOutline className={`hidden sm:inline text-xs transition-transform duration-200 ${locationOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Desktop Dropdown */}
                {locationOpen && (
                  <>
                    <div className='fixed inset-0 z-40' onClick={closeLocation} />
                    <div className='absolute top-10 right-0 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 p-4 hidden md:block w-[500px]'>
                      <p className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-3'>Select Division</p>
                      <div className='flex gap-3'>
                        {/* Division List */}
                        <div className='w-40 flex-shrink-0'>
                          {Object.keys(divisions).map((div) => (
                            <button
                              key={div}
                              onClick={() => setSelectedDivision(div)}
                              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex justify-between items-center ${selectedDivision === div ? 'bg-green-50 text-green-600' : 'text-gray-700 hover:bg-gray-50'}`}
                            >
                              {div}
                              <span className='text-gray-400 text-xs'>›</span>
                            </button>
                          ))}
                        </div>
                        {/* District List */}
                        <div className='flex-1 border-l border-gray-100 pl-3'>
                          {selectedDivision ? (
                            <>
                              <p className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-2'>{selectedDivision} Districts</p>
                              <div className='grid grid-cols-2 gap-1 max-h-60 overflow-y-auto'>
                                {divisions[selectedDivision].map((district) => (
                                  <button
                                    key={district}
                                    onClick={() => handleSelect(district)}
                                    className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedLocation === district ? 'bg-green-500 text-white' : 'text-gray-600 hover:bg-green-50 hover:text-green-600'}`}
                                  >
                                    {district}
                                  </button>
                                ))}
                              </div>
                            </>
                          ) : (
                            <div className='flex items-center justify-center h-full text-gray-400 text-sm'>
                              ← Select a division
                            </div>
                          )}
                        </div>
                      </div>
                      <div className='border-t border-gray-100 mt-3 pt-3'>
                        <button onClick={() => handleSelect('Bangladesh')} className='text-sm text-gray-500 hover:text-green-500 transition-colors'>
                          🌍 All Bangladesh
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Cart */}
              <div className='relative cursor-pointer'>
                <BsCart3 className='text-2xl text-gray-700' />
                <span className='absolute -top-1 -right-1 bg-green-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center'>3</span>
              </div>

              {/* Login */}
              <button className='bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors active:scale-95'>
                Login
              </button>

              {/* Hamburger */}
              <button onClick={() => setMenuOpen(!menuOpen)} className='md:hidden text-gray-700'>
                {menuOpen ? <IoCloseOutline className='text-2xl' /> : <IoMenuOutline className='text-2xl' />}
              </button>
            </div>

          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className='md:hidden pb-4 space-y-3 border-t border-gray-100 pt-3'>
              <div className='flex items-center bg-gray-100 rounded-full px-4 py-2 gap-2'>
                <IoSearchOutline className='text-gray-400' />
                <input type="text" placeholder='Search fresh groceries...' className='bg-transparent text-sm outline-none w-full placeholder-gray-400' />
              </div>
              <ul className='flex flex-col gap-3'>
                <li><a href="/" className='text-gray-700 hover:text-green-500 text-sm font-medium'>Home</a></li>
                <li><a href="/shop" className='text-gray-700 hover:text-green-500 text-sm font-medium'>Shop</a></li>
                <li><a href="/categories" className='text-gray-700 hover:text-green-500 text-sm font-medium'>Categories</a></li>
                <li><a href="/contact" className='text-gray-700 hover:text-green-500 text-sm font-medium'>Contact</a></li>
              </ul>
            </div>
          )}
        </Container>
      </nav>

      {/* Mobile Location Modal */}
      {locationOpen && (
        <div className='md:hidden fixed inset-0 z-50 bg-white flex flex-col'>
          <div className='flex items-center justify-between px-4 py-4 border-b border-gray-100'>
            <button onClick={closeLocation} className='text-gray-600'>
              <IoCloseOutline className='text-2xl' />
            </button>
            <h2 className='font-bold text-gray-900'>Select Location</h2>
            <button onClick={() => handleSelect('Bangladesh')} className='text-green-500 text-sm font-medium'>
              Reset
            </button>
          </div>

          <div className='flex flex-1 overflow-hidden'>
            {/* Division List */}
            <div className='w-36 border-r border-gray-100 overflow-y-auto flex-shrink-0'>
              {Object.keys(divisions).map((div) => (
                <button
                  key={div}
                  onClick={() => setSelectedDivision(div)}
                  className={`w-full text-left px-3 py-3 text-sm font-medium border-b border-gray-50 transition-colors ${selectedDivision === div ? 'bg-green-50 text-green-600' : 'text-gray-700'}`}
                >
                  {div}
                </button>
              ))}
            </div>

            {/* District List */}
            <div className='flex-1 overflow-y-auto p-3'>
              {selectedDivision ? (
                <div className='grid grid-cols-2 gap-2'>
                  {divisions[selectedDivision].map((district) => (
                    <button
                      key={district}
                      onClick={() => handleSelect(district)}
                      className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedLocation === district ? 'bg-green-500 text-white' : 'text-gray-600 bg-gray-50 hover:bg-green-50 hover:text-green-600'}`}
                    >
                      {district}
                    </button>
                  ))}
                </div>
              ) : (
                <div className='flex items-center justify-center h-full text-gray-400 text-sm'>
                  ← Select a division
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Navbar