import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import { toast } from 'react-toastify'
import axios from 'axios'

const Appointment = () => {
  const docId = useParams().docId
  console.log(docId);
  const {doctors, currencySymbol, backendUrl, token, getDoctorsData} = useContext(AppContext)
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const navigate = useNavigate()

  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex]= useState(0)
  const [slotTime, setSlotTime] = useState('')
  const [selectedDateTime, setSelectedDateTime] = useState(null)


  const fetchDocInfo = async () => {
    const docInfo = doctors.find(doc => doc._id === docId)
    setDocInfo(docInfo)
  }

  const getavailableSlots = async () => {
    if (!docInfo) return

    setDocSlots([])   

     // getting Current Date
     let today = new Date()

     for (let i=0; i <= 10; i++){
      // getting date with index
      let currentDate =new Date(today)
      currentDate.setDate(today.getDate() + i)

       // setting end time of the date with index
      let endTime = new Date()
      endTime.setDate(today.getDate() + i)
      endTime.setHours(21,0,0,0)
      // setting Hours
      if (today.getDate() === currentDate.getDate()){
        currentDate.setHours(currentDate.getHours()> 10 ? currentDate.getHours() + 1 : 10)
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)

      }else{
        currentDate.setHours(10)
        currentDate.setMinutes(0)
      }
      let timeSlots = []

      while(currentDate < endTime){
        let formattedTime = currentDate.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit', hour12 : true})
        let day = currentDate.getDate()
        let month = currentDate.getMonth()+1
        let year = currentDate.getFullYear()

        const slotDate = day+'-'+month+'-'+ year
        const slotTime = formattedTime

        const isSlotAvailable =
          docInfo.slots_booked?.[slotDate]?.includes(slotTime)
            ? false
            : true


        if (isSlotAvailable){
        // add slot to the array
        timeSlots.push({
          datetime: new Date(currentDate),
          time : formattedTime
        })
      }
        // increment time by 30 Minutes
        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }
      setDocSlots(prev => ([...prev, timeSlots]))
      console.log(timeSlots)
     }
  }

  const bookAppointment=async () => {
    if (!token){
      toast.warn('Login to book Appointment')
      return navigate('/login')
    }
    try {
      if (!selectedDateTime) {
        toast.warn("Please select a time slot")
        return
      }

      const date = selectedDateTime
      
      let day = date.getDate()
      let month = date.getMonth() + 1
      let year = date.getFullYear()

      const slotDate = day+'-'+month+'-'+ year

      console.log(docId, slotDate, slotTime, token)
      const {data} = await axios.post(backendUrl+'/api/user/book-appointment', {docId, slotDate, slotTime}, {headers:{'Authorization': `Bearer ${token}`,},});

      console.log('the data.success', data.success);
      
      if (data.success) {
        console.log("in if success")
        toast.success(data.message)
        getDoctorsData()
        navigate('/my-appointments')
      } else {
        console.log('in else');
        
        toast.error(data.error)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() =>{
    fetchDocInfo()
  },[doctors, docId])

  useEffect(() => {
    getavailableSlots()

  },[docInfo])

  useEffect(() => {
    console.log(docSlots)
  },[docSlots])

  return (
  docInfo && (
    <div className="px-4 sm:px-8 lg:px-16 mt-10">

      {/* ---------- Doctor Details ---------- */}
      <div className="flex flex-col md:flex-row gap-8">

        {/* Doctor Image */}
        <img
          className="w-full md:w-72 h-72 object-cover bg-indigo-100 rounded-xl"
          src={docInfo.image}
          alt=""
        />

        {/* Doctor Info */}
        <div className="flex-1 border border-gray-200 rounded-xl p-6 bg-white shadow-sm">

          {/* Name */}
          <p className="flex items-center gap-2 text-2xl font-semibold text-gray-800">
            {docInfo.name}
            <img className="w-5" src={assets.Check_Mark_Icon} alt="" />
          </p>

          {/* Degree + Experience */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mt-2">
            <p>
              {docInfo.degree} - {docInfo.speciality}
            </p>
            <span className="px-3 py-1 border rounded-full text-xs">
              {docInfo.experience} Years Experience
            </span>
          </div>

          {/* About */}
          <div className="mt-5">
            <p className="text-sm font-medium text-gray-800">About</p>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              {docInfo.about}
            </p>
          </div>

          {/* Fees */}
          <p className="text-gray-700 font-medium mt-5">
            Appointment Fees:
            <span className="text-gray-600 ml-2">
              {currencySymbol} {docInfo.fees}
            </span>
          </p>

        </div>
      </div>

      {/* ---------- Booking Slots ---------- */}
      <div className="mt-12">

        <p className="font-semibold text-gray-800 text-lg">
          Booking Slots
        </p>

        {/* Date Selection */}
        <div className="flex gap-4 overflow-x-auto mt-4 pb-2">

          {docSlots?.length > 0 &&
            docSlots.map((item, index) => (
              <div
                key={index}
                onClick={() => setSlotIndex(index)}
                className={`text-center px-5 py-4 min-w-[70px] rounded-full cursor-pointer transition-all ${
                  slotIndex === index
                    ? "bg-indigo-500 text-white"
                    : "border border-gray-300 text-gray-600"
                }`}
              >
                <p className="text-sm">
                  {item[0] &&
                    daysOfWeek[item[0].datetime.getDay()]}
                </p>
                <p className="font-medium">
                  {item[0] &&
                    item[0].datetime.getDate()}
                </p>
              </div>
            ))}

        </div>

        {/* Time Selection */}
        <div className="flex gap-3 overflow-x-auto mt-6 pb-2">

          {docSlots?.length > 0 &&
            docSlots[slotIndex]?.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  setSlotTime(item.time);
                  setSelectedDateTime(item.datetime);
                }}
                className={`text-sm px-5 py-2 rounded-full border transition-all whitespace-nowrap ${
                  item.time === slotTime
                    ? "bg-indigo-500 text-white"
                    : "border-gray-300 text-gray-500 hover:bg-gray-100"
                }`}
              >
                {item.time.toLowerCase()}
              </button>
            ))}

        </div>

        {/* Book Button */}
        <button
          onClick={bookAppointment}
          className="mt-8 bg-blue-500 hover:bg-blue-600 text-white px-10 py-3 rounded-full transition-all"
        >
          Book an Appointment
        </button>

      </div>

      {/* ---------- Related Doctors ---------- */}
      <RelatedDoctors
        docId={docId}
        speciality={docInfo.speciality}
      />

    </div>
  )
);

}

export default Appointment