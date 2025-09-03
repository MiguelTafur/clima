import styles from "./Form.module.css" 
import { countries } from "../../data/countries";
import { useState, type ChangeEvent } from "react";
import type { SearchType } from "../../types";
import Alert from "../Alert/Alert";

type FormProps = {
    fetchWeather: (search : SearchType) => Promise<void>
}

export default function Form({fetchWeather} : FormProps) {

    const [search, setSearch] = useState<SearchType>({
        city: '',
        country: ''
    })

    const [alert, setAlert] = useState('')

    const handleChange = (e : ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
        setSearch({
            ...search,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e : ChangeEvent<HTMLFormElement>) => {
        e.preventDefault()
        if(Object.values(search).includes('')) {
            setAlert('Todos los campos son obligatorios')
            return
        }

        fetchWeather(search)
    }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
        {alert && <Alert>{alert}</Alert>}
        <div className={styles.field}>
            <label htmlFor="city">Ciudad:</label>
            <input type="text" id="city" name="city" placeholder="Ciudad" value={search.city} onChange={handleChange}/>
        </div>

        <div className={styles.field}>
            <label htmlFor="country">País:</label>
            <select id="country" name="country" value={search.country} onChange={handleChange}>
                <option value="">-- Selecciona un País --</option>
                {countries.map(countrie => (
                    <option key={countrie.code} value={countrie.code}>{countrie.name}</option>
                ))}
            </select>
        </div>

        <input type="submit" value="Consultar Clima" />
    </form>
  )
}
