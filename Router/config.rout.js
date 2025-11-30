import musicRef from "./music.js"

export const startRoute = (server) => {
   
    server.use('/music',musicRef)
};



