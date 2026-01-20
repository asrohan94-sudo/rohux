import React, { useState } from 'react'
import Title from '../../components/Title'
import { assets, dashboardDummyData } from '../../assets/assets'

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(dashboardDummyData)

  return (
    <div>
      <Title
        align="left"
        font="outfit"
        title="Dashboard"
        subtitle={`This admin dashboard provides a simple and powerful way to manage your hotel business.
        From adding and listing rooms to tracking bookings and guest details, everything is organized in one place.
        With real-time updates and an intuitive layout, managing your hotel has never been easier or more efficient.`}
      />

      {/* Stats Cards */}
      <div className="flex gap-4 my-8 flex-wrap">
        <div className="bg-primary/3 border border-primary/10 rounded flex p-4 pr-8">
          <img
            src={assets.totalBookingIcon}
            alt="Total Bookings"
            className="max-sm:hidden h-10"
          />
          <div className="flex flex-col sm:ml-4 font-medium">
            <p className="text-blue-500 text-lg">Total Bookings</p>
            <p className="text-neutral-400 text-base">
              {dashboardData.totalBookings}
            </p>
          </div>
        </div>

        <div className="bg-primary/3 border border-primary/10 rounded flex p-4 pr-8">
          <img
            src={assets.totalRevenueIcon}
            alt="Total Revenue"
            className="max-sm:hidden h-10"
          />
          <div className="flex flex-col sm:ml-4 font-medium">
            <p className="text-blue-500 text-lg">Total Revenue</p>
            <p className="text-neutral-400 text-base">
              {dashboardData.totalRevenue}
            </p>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <h2 className="text-xl text-blue-950/70 font-medium mb-5">
        Recent Bookings
      </h2>

      <div className="w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-96 overflow-y-scroll">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-4 text-gray-800 font-medium">User Name</th>
              <th className="py-3 px-4 text-gray-800 font-medium max-sm:hidden">Room Name</th>
              <th className="py-3 px-4 text-gray-800 font-medium text-center">
                Total Amount
              </th>
              <th className="py-3 px-4 text-gray-800 font-medium text-center">
                Payment Status
              </th>
            </tr>
          </thead>

          <tbody className='text-sm'>
              {
                dashboardData.bookings.map((item,index)=>(
                    <tr key={index}>
                        <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                            {item.user.username}
                        </td>

                         <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                            {item.room.roomType}
                        </td>

                         <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>
                            $ {item.totalPrice}
                        </td>

                        <td className='py-3 px-4 border-t border-gray-300 flex justify-center '>
                           <button className= {`py-1 px-3 text-xs rounded-full max-auto  ${item.isPaid ? 'bg-green-200 text-center'
                            : 'bg-amber-200 text-yellow-600 '
                           }`}>
                               {item.isPaid ? 'Completed ' : 'Pending'}
                           </button>
                        </td>
                    </tr>
                ))
              }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard
