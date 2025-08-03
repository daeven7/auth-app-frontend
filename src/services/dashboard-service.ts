import api from "../config/axiosConfig";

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
    let data="hello world";
    return data;
  },

  getUserStats: async (): Promise<GameStatsResponse> => {
    const { data } = await api.get("http://localhost:3000/api/game/stats");
    console.log(data);
    return data;
  },
};

