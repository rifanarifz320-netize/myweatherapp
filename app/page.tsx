import { Suspense } from "react";
import { getWeather } from "./lib/weather";

type Obj = {
  searchParams : Promise<{[key:string]:string}> 
}

async function Weather({searchParams}:Obj) {
  const { city } = await searchParams;
  const weather = await getWeather( city ||'London');
  console.log("city",city)

  return <div className="min-h-screen bg-slate-100 p-6">
  <div className="max-w-5xl mx-auto bg-white p-8 rounded-2xl shadow-md">

    <h1 className="text-blue-900 text-3xl font-bold">
      Weather App-new
    </h1>

    <p className="text-sm text-gray-500 mt-1">
      Your daily weather forecast
    </p>

    <form action="" className="flex gap-3 mt-6">
      <input
        type="text"
        name="city"
        placeholder="Enter place"
        className="flex-1 border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Search
      </button>
    </form>

    <div className="mt-8 bg-blue-50 p-6 rounded-xl">
      <p className="text-gray-500 text-sm">Location</p>

      <p className="text-2xl font-semibold text-gray-800 mt-2">
        {weather.location.name}
      </p>

      <p className="text-gray-500">
        {weather.location.country}
      </p>

      <p className="text-5xl font-bold text-blue-600 mt-5">
        {weather.current.temp_c}°C
      </p>
    </div>

  </div>
</div>
}
export default function App({searchParams}:Obj) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Weather searchParams={searchParams}/>
    </Suspense>
  )
}