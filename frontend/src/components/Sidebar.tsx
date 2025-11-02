import { useRef, useState } from 'react'
import '../styles/Sidebar.css'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP);

//Use HTML <TEMPLATE> for Three.js cards

export default function Sidebar() {
    
    const arrowSVGRef = useRef<SVGSVGElement>(null)
    const remindersContainer = useRef<HTMLDivElement>(null)
    const sidebarRef = useRef<HTMLElement>(null)
    const [isReminderOpen, setIsReminderOpen] = useState(true)
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)

    function handleRotation() {
        gsap.to(arrowSVGRef.current, { rotation: isReminderOpen ? 0 : 90, duration: 0.25})
        gsap.to(remindersContainer.current, { height: isReminderOpen ? "30px" : "200px"})
        setIsReminderOpen(prevIsOpen => !prevIsOpen)
    }

    function handlePopup() {

    }

    //make this a timeline

    function sidebarToggle() {
        gsap.to(sidebarRef.current, {width: isSidebarOpen ? 320 : 0, duration: 0.3})
        setIsSidebarOpen(prevIsOpen => !prevIsOpen)
    }

    function deleteReminder() {

    }

    return (
        <>
            <button id='sidebar-button' onClick={sidebarToggle}>

            </button>
            <aside ref={sidebarRef}>
                <button id='new-button' onClick={handlePopup}>
                    <svg xmlns="http://www.w3.org/2000/svg" height="28px" width="28px" viewBox="0 -960 960 960" fill="#1f1f1f">
                        <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/>
                    </svg>
                </button>
                <div style={{width: "100%"}}>
                    <section id='reminders-container' ref={remindersContainer}>
                        <div className='reminders-head'>
                            <h3>Reminders</h3>
                            <button onClick={handleRotation}>
                                <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" ref={arrowSVGRef} fill="#1f1f1f" style={{transform: "rotate(90deg"}}>
                                    <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                </svg>
                            </button>
                        </div>
                        <ul id='reminders-body'>
                            <li>
                                <span>List item</span>
                                <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f">
                                        <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
                                    </svg>
                                </span>
                            </li>
                            <li>
                                <span>List item</span>
                                <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f">
                                        <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
                                    </svg>
                                </span>
                            </li>
                        <li>
                                <span>List item</span>
                                <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f">
                                        <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
                                    </svg>
                                </span>
                            </li>
                        </ul>
                    </section>
                    <button id='archive-button'>Archive</button>
                </div>
            </aside>
        </>
    )
}