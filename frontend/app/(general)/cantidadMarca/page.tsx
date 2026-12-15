'use client'

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js'

import { Pie } from 'react-chartjs-2'
import { useEffect, useState } from 'react'
import { fetchCantidadMarca } from '../../Servicios/api'

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Page() {

    const [charData, setCharData] = useState({
        labels: [] as string[],
        datasets: [{
            label: 'Cantidad de productos por marca',
            data: [] as number[],
            backgroundColor: [
                '#FF6384',
                '#36A2EB',
                '#FFCE56'
            ]
        }]
    })

    useEffect(() => {

        fetchCantidadMarca().then((data) => {

            const labels = data.map((item: any) => item.marca);
            const cantidad = data.map((item: any) => Number(item.cantidad));

            setCharData({
                labels: labels,
                datasets: [{
                    label: 'Cantidad de productos por marca',
                    data: cantidad,
                    backgroundColor: [
                        '#FF6384',
                        '#36A2EB',
                        '#FFCE56'
                    ]
                }]
            })
        })

    }, [])

    return (
        <Pie data={charData}></Pie>
    )
}