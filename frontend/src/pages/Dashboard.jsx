import { useEffect, useState } from 'react'

export default function Dashboard() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch('http://localhost:5000/dashboard-data')
      .then(res => res.json())
      .then(setData)
      .catch(() => setData(null))
  }, [])

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 font-medium">
        Failed to load data
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-[28rem]">
        <h2 className="text-2xl font-bold mb-4 text-center">{data.name}'s Dashboard</h2>
        <p className="mb-2 text-center">Referral Code: <strong>{data.referralCode}</strong></p>
        <div className="grid grid-cols-3 gap-4 text-center mt-6 mb-6">
          <div className="bg-blue-100 p-4 rounded-xl">
            <h3 className="text-sm">Total Donations</h3>
            <p className="text-lg font-bold">₹{data.totalDonations}</p>
          </div>
          <div className="bg-green-100 p-4 rounded-xl">
            <h3 className="text-sm">XP</h3>
            <p className="text-lg font-bold">{data.xp}</p>
          </div>
          <div className="bg-yellow-100 p-4 rounded-xl">
            <h3 className="text-sm">Level</h3>
            <p className="text-lg font-bold">{data.level}</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Badges</h4>
          <p className="mb-4">{data.badges.join(', ')}</p>
          <h4 className="font-semibold">Rewards</h4>
          <p>{data.rewards.join(', ')}</p>
        </div>
      </div>
    </div>
  )
}

