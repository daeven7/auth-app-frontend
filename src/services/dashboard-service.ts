import api from "../config/axiosConfig";
import { ENDPOINTS } from "../utils/constants.utils";

export type GameStatsResponse = {
  stats: {
    wins: number;
    losses: number;
    draws: number;
    _id: string;
  };
};


export const dashboardService = {
  getData: async (): Promise<string> => {
    // const { data } = await api.get<void>(ENDPOINTS.GET_DASHBOARD_DATA);
    // return data;
    // return "Hello World";
    let data="hello world";
    return data;
  },

  getUserStats: async (): Promise<GameStatsResponse> => {
    // const { data } = await api.get<void>(ENDPOINTS.GET_DASHBOARD_DATA);
    // return data;
    // return "Hello World";
    const { data } = await api.get("http://localhost:3000/api/game/stats");
    console.log(data);
    return data;
  },
};

