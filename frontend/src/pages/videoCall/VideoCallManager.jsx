import React, { useEffect } from 'react'
import useVideoCallStore from '../store/videoCallStore'
import useUserStore from '../store/useUserStore'
import { useCallback } from 'react'
import VideoCallModel from './videoCallModel'

const VideoCallManager = ({ socket }) => {

    const {

        setIncomingCall,
        setCallType,
        setCurrentCall,
        setCallModelOpen,
        setCallStatus,
        endCall
    } = useVideoCallStore()

    const { user } = useUserStore();

    useEffect(() => {

        if (socket) return;

        const handleIncomingCall = ({ callerId, callerName, callerAvatar, callId, callType }) => {
            setIncomingCall({
                callerId,
                callerAvatar,
                callerName,
                callId
            })

            setCallType(callType)
            setCallModelOpen(true)
            setCallStatus("ringing")
        }

        const handleCallEnded = ({ reason }) => {
            setCallStatus("failed")
            setTimeout(() => {
                endCall()
            }, 2000);
        }

        socket.on("Incoming_call", handleIncomingCall)
        socket.on("call_failed", handleCallEnded)

        return () => {
            socket.off("Incoming_call", handleIncomingCall)
            socket.off("call_failed", handleCallEnded)
        }

    }, [socket, setIncomingCall, setCallType, setCallModelOpen, setCallStatus, endCall])



    // Memorize Person to initiate to call
    const initiateCall = useCallback((recieverId, recieverName, recieverAvatar, callType = "video") => {
        const callId = `${user?.id}-${recieverId}-${new Date.now()}`

        const callData = {
            callId,
            participantId: recieverId,
            participantName: recieverName,
            participantAvatar: recieverAvatar,
        }



        setCurrentCall(callData)
        setCallType(callType)
        setCallModelOpen(true)
        setCallStatus("calling")


        // emit the initiate
        socket.emit("initiate_call", {
            callerId: user?.id,
            recieverId,
            callType,
            callerInfo: {
                username: user.username,
                profilePicture: user.profilePicture,
            }
        })

    }, [
        user, socket, setCurrentCall, setCallType, setCallModelOpen, setCallStatus
    ])





    // suppose initiate call function to store the data
    useEffect(() => {
        // useVideoCallStore().getState().initiateCall = initiateCall
        useVideoCallStore.getState().initiateCall = initiateCall
    }, [initiateCall])




    return (

        <VideoCallModel socket={socket} />

    )
}

export default VideoCallManager