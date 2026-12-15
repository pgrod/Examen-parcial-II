'use client'

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js'

import { fetchPromedioCategoria } from '../../Servicios/api'
import { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export default function Page() {

    const [charData, setCharData] = useState({
        labels: [] as string[],
        datasets: [{
            label: 'Promedio de productos por categoria',
            data: [] as number[],
            borderColor: 'rgb(75, 192, 192)'
        }]
    })

   useEffect(() => {

    fetchPromedioCategoria().then((data) => {

        const labels = data.map((item: any) => item.categoria);
        const promedio = data.map((item: any) => Number(item.promedio));

        setCharData({
            labels: labels,
            datasets: [{
                label: 'Promedio de productos por categoria',
                data: promedio,
                borderColor: 'rgb(75, 192, 192)'
            }]
        })
    })

}, [])

    return (
        <Line data={charData}></Line>
    )
}