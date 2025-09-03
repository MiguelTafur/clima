import axios from "axios"
//import { object, string, number, type InferOutput, parse } from "valibot"
import z from "zod"
import type { SearchType } from "../types"
import { useMemo, useState } from "react"

// TYPE GUARD O ASSERTION
/*function isWeatherResponse(weather: unknown) : weather is Weather {
    return(
        Boolean(weather) &&
        typeof weather === 'object' &&
        typeof (weather as Weather).name === 'string' &&
        typeof (weather as Weather).main.temp === 'number' &&
        typeof (weather as Weather).main.temp_max === 'number' &&
        typeof (weather as Weather).main.temp_min === 'number' 
    )
}*/


// VALIBOT
/*const WeatherSchema = object({
    name: string(),
    main: object({
        temp: number(),
        temp_max: number(),
        temp_min: number()
        })
        })
        type Weather = InferOutput<typeof WeatherSchema>
        */
       
// ZOD
const Weather = z.object({
    name: z.string(),
    main: z.object({
        temp: z.number(),
        temp_max: z.number(),
        temp_min: z.number()
    })
})
export type Weather = z.infer<typeof Weather>

const initialState = {
    name: '',
    main: {
        temp: 0,
        temp_max: 0,
        temp_min: 0
    }
}

export default function useWeather() {

    const [weather, setWeather] = useState<Weather>(initialState)

    const [loading, setLoading] = useState(false)

    const [notFound, setNotFount] =useState(false)

    const fetchWeather = async (search : SearchType) => {
        setLoading(true)
        setWeather(initialState)
        setNotFount(false);
        try {
            
            const appid = import.meta.env.VITE_API_KEY
            const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${search.city},${search.country}&appid=${appid}`
            const {data} = await axios(geoUrl)

            if(!data[0]) {
                setNotFount(true)
                return
            }

            const lat = data[0].lat
            const lon = data[0].lon

            const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${appid}`

            // Castear el type
            /*const {data: weatherData} = await axios<Weather>(weatherURL)
            console.log(weatherData)*/

            // Type Guards
            /*const {data: weatherData} = await axios(weatherURL)
            const result = isWeatherResponse(weatherData)
            if(result) {
                console.log(weatherData.name)
            } else {
                console.log('Respuesta mal formada')
            }*/

            // ZOD
            const {data: weatherData} = await axios(weatherURL)
            const result = Weather.safeParse(weatherData)
            if(result.success) {
                setWeather(result.data)
            }

            // VALIBOT
            /*const {data: weatherData} = await axios(weatherURL)
            const result = parse(WeatherSchema, weatherData)
            if(result) {
                console.log(result.name)
            }*/
            
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const hasWeatherData = useMemo(() => weather.name , [weather])

  return {
    weather,
    loading,
    notFound,
    fetchWeather,
    hasWeatherData
  }
}
