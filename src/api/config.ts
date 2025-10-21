export const API_CONFIG = {
    BASE_URL: "https://api.openweathermap.org/data/2.5",
    GEO: "https://api.openweathermap.org/geo/1.0",
    API_KEY: import.meta.env.VITE_OPENWEATHER_API_KEY,
    DEFAULT_PARAMS: {
        units: "metric", // 使用公制单位（摄氏度、米/秒等）
        appid: import.meta.env.VITE_OPENWEATHER_API_KEY,
    },
};