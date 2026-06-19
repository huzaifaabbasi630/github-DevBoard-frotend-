import axios from 'axios';
import { GithubData, ContributionData, ActivityItem } from '../types/github.types';

const rawApiUrl = import.meta.env.VITE_API_URL || '';
const VITE_API_URL = rawApiUrl.replace(/\/+$/, '');

export async function fetchGithubData(username: string): Promise<GithubData> {
  try {
    const response = await axios.get<GithubData>(`${VITE_API_URL}/api/github/${username}`);
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.error || error.message || 'An error occurred while fetching data';
    throw new Error(errorMessage);
  }
}

export async function fetchContributions(username: string): Promise<ContributionData> {
  try {
    const response = await axios.get<ContributionData>(`${VITE_API_URL}/api/github/${username}/contributions`);
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.error || error.message || 'An error occurred while fetching contributions';
    throw new Error(errorMessage);
  }
}

export async function fetchActivity(username: string): Promise<ActivityItem[]> {
  try {
    const response = await axios.get<ActivityItem[]>(`${VITE_API_URL}/api/github/${username}/activity`);
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.error || error.message || 'An error occurred while fetching activity';
    throw new Error(errorMessage);
  }
}
