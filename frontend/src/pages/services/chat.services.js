// import { io } from "socket.io-client"
// import useUserStore from "../store/useUserStore";


// let socket = null;


// export const initializeSocket = () => {
//    //  let { user } = useUserStore(); // //  run when app.jsx don't create user._id

//     if (socket) return socket;

//     let backendUrl = import.meta.env.VITE_BACKEND_URL

//     socket = io(backendUrl, {
//         withCredentials: true,
//         transports: ["websocket", "polling"],
//         reconnectionAttempts: 5,
//         reconnectionDelay: 1000,
//     })

//     socket("connect", () => {
//         console.log("socket connected", socket._id)
//         socket.emit("user_connected", user._id)
//     })


//     socket("connect_error", (error) => {
//         console.log("socket connecting error", error)
//     })


//     socket("disconnect", (reason) => {
//         console.log("socket disconnectin error", reason)
//     })

//     return socket;
// }


// export const getSocket = () => {
//     if (!socket) {
//         return initializeSocket();
//     }
//     return socket;
// }


// export const disconnectSocket = () => {
//     if (socket) {
//         socket.disconnect();
//         socket = null;
//     }
//     return socket;
// }


















import { io } from "socket.io-client";

let socket = null;

export const initializeSocket = (userId) => {
    if (socket) return socket;

    let backendUrl = import.meta.env.VITE_BACKEND_URL;

    socket = io(backendUrl, {
        withCredentials: true,
        transports: ["websocket", "polling"],
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
    });

    socket.on("connect", () => {
        console.log("socket connected", socket.id);
        socket.emit("user_connected", userId);
    });

    socket.on("connect_error", (error) => {
        console.log("socket connecting error", error);
    });

    socket.on("disconnect", (reason) => {
        console.log("socket disconnected", reason);
    });

    return socket;
};

export const getSocket = () => {
    if (!socket) {
        throw new Error("Socket not initialized yet!");
    }
    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
};
