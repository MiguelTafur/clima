export const formatTemperature = (temperature : number) : number => {
    const kelvyn = 273.15
    return parseInt((temperature - kelvyn).toString())
}