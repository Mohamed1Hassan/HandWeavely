import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from '../env'

export const backendClient = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false, // Critical for real-time data
    token: process.env.SANITY_API_TOKEN,
})
