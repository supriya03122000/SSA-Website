import logo from './SSA-logo.png'
import hero from './hero.gif'
import vector from './vector.jpg'
import about from './about-us.jpg'
import waveBg from './wave-bg.jpg'
import glimpse1 from './glimpse-img1.jpg'
import glimpse2 from './glimpse-img2.jpg'
import academy from './academy.jpg'
import camps from './camps.png'
import performance from './performance.jpg'
import launching from './launching.png'
import flag from './flag.png'
import craig from './craig.jpg'
import stephen from './stephen.jpg'
import cameron from './cameron.jpg'
import coaches from './coaches.png'
import events from './events.png'
import trophy from './trophy.png'
import video1 from './video1.mp4'
import video2 from './video2.mp4'
import video3 from './video3.mp4'
import video4 from './video4.mp4'

export const assets = {
    logo,
    hero,
    vector,
    about,
    waveBg,
    glimpse1,
    glimpse2,
    academy,
    camps,
    performance,
    launching,
    flag,
    craig,
    stephen,
    cameron,
    coaches,
    events,
    trophy,
    video1,
    video2,
    video3,
    video4
}

export const programsData = [
    {
        title: "Academy",
        desc: "Live and train with us",
        image: assets.academy,
    },
    {
        title: "Camps",
        desc: "Train like a pro with us",
        image: assets.camps,
    },
    {
        title: "Performance",
        desc: "Elevate your game with us",
        image: assets.performance,
    },
]

export const connectivityData = [
    {
        name: "Hunter Valley Golf & Country Club",
        distance: "220m",
    },
    {
        name: "Rydges Resort Hunter Valley",
        distance: "220m",
    },
    {
        name: "Cressnock Airport",
        distance: "220m",
    },
    {
        name: "Cressnock CBD",
        distance: "220m",
    },
    {
        name: "Nulkaba Public School",
        distance: "220m",
    },
    {
        name: "Cressnock Hospital",
        distance: "220m",
    },
    {
        name: "McDonalds, KFC, Oporto",
        distance: "220m",
    },
]

export const videos = [
    {
        title: "Tennis",
        badges: ["9 Clay Courts ", "4 Hard Courts"],
        desc: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, ",
        video: assets.video1,

    },
    {
        title: "Accommodation",
        badges: ["5 Star Hotel"],
        desc: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
        video: assets.video2,

    },
    {
        title: "Fitness",
        badges: ["Gym", "Fitness Room"],
        desc: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
        video: assets.video3,

    },
    {
        title: "Recovery",
        badges: ["Spa", "Pool", "Massage"],
        desc: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
        video: assets.video4,

    },
]

export const teamData = [
    {
        image: assets.craig,
        name: "Craig Tiley",
        role: "CEO Tennis Australia & Australian Open",
    },
    {
        image: assets.stephen,
        name: "Stephen Farrow",
        role: "Director - Tournament, Players & International Relations",
    },
    {
        image: assets.cameron,
        name: "Cameron Pearson",
        role: "Head Major Events - Tennis Australia",
    },
]