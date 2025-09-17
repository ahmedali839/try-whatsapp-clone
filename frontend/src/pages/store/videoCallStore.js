import { create } from "zustand"
import { subscribeWithSelector } from "zustand/middleware"




const useVideoCallStore = create(

    subscribeWithSelector((get, set) => (
        {

            // call state
            currentCall: null,
            incomingCall: null,
            isCallActive: false,
            callType: null,

            // media state
            localStreme: null,
            remoteStreme: null,
            isVideoEnabled: true,
            isAudioEnabled: true,

            // webRTC
            peerConnection: null,
            iceCandidatesQueue: [], // Queue for ICE candidates
            isCallModelOpen: false,
            callStatus: "idle", // idle, calling, ringing, connecting, connected, ended 



            // Actions:
            setCurrentCall: (call) => {
                set({ currentCall: call })
            },


            setIncomingCall: (call) => {
                set({ incomingCall: call })
            },

            setCallActive: (active) => {
                set({ isCallActive: active })
            },

            setCallType: (type) => {
                set({ callType: type })
            },

            setLocalStreme: (string) => {
                set({ localStreme: string })
            },

            setRemoteStreme: (string) => {
                set({ remoteStreme: string })
            },

            setPeerConnection: (pc) => {
                set({ peerConnection: pc })
            },

            setCallModelOpen: (open) => {
                set({ isCallModel: open })
            },

            setCallStatus: (status) => {
                set({ callStatus: status })
            },

            addIceCandidate: (candidate) => {
                const { iceCandidatesQueue } = get();
                set({ iceCandidatesQueue: [...iceCandidatesQueue, candidate] })
            },


            processQueuedIceCandidates: async () => {
                const { peerConnection, iceCandidatesQueue } = get()
                if (peerConnection && peerConnection.remoteDescription && iceCandidatesQueue.length > 0) {
                    for (const candidate of iceCandidatesQueue) {
                        try {
                            await peerConnection.addIceCandidate(new RTCIceCandidate(candidate))
                        } catch (error) {
                            console.error("ICE Candidate Error", error);
                        }
                    }
                    set({ iceCandidatesQueue: [] })
                }
            },

            toggleVideo: () => {
                const { localStreme, isVideoEnabled } = get()

                if (localStreme) {
                    const videoTrack = localStreme.getVideoTracks()[0]
                    if (videoTrack) {
                        videoTrack.enabled = !isVideoEnabled
                        set({ isVideoEnabled: !isVideoEnabled })
                    }
                }
            },

            // togglle auti
            toggleAudio: () => {
                const { localStreme, isAudioEnabled } = get()

                if (localStreme) {
                    const audioTrack = localStreme.getAudioTracks()[0]
                    if (audioTrack) {
                        audioTrack.enabled = !isAudioEnabled
                        set({ isAudioEnabled: !isAudioEnabled })
                    }
                }
            },


            // endCall: 
            endCall: () => {
                const { localStreme, peerConnection } = get()
                if (localStreme) {
                    localStreme.getAudioTracks().forEach((track) => track.stop())
                }

                if (peerConnection) {
                    peerConnection.close();
                }

                set({
                    currentCall: null,
                    incomingCall: null,
                    isCallActive: false,
                    callType: null,
                    localStreme: null,
                    remoteStreme: null,
                    isVideoEnabled: true,
                    isAudioEnabled: true,
                    peerConnection: null,
                    iceCandidatesQueue: [],
                    isCallModelOpen: false,
                    callStatus: "idle",
                })
            },

            // clear Incoming Call
            clearIncomingCall: () => {
                set({ incomingCall: null })
            }
        }
    ))
)

export default useVideoCallStore