/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Heart, 
  Music, 
  Volume2, 
  VolumeX, 
  Quote, 
  HandHeart as Pray, 
  Image as ImageIcon,
  PlayCircle,
  PauseCircle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X
} from 'lucide-react';

// --- Constants ---
const PASTOR_NAME = "Pastor Theo Owase";
const BIBLE_VERSE = {
  text: "And I will give you shepherds after my own heart, who will feed you with knowledge and understanding.",
  reference: "Jeremiah 3:15"
};

const PASTOR_FAVORITES = {
  verses: [
    { text: "The LORD is my shepherd; I shall not want.", ref: "Psalm 23:1" },
    { text: "I can do all things through Christ who strengthens me.", ref: "Philippians 4:13" }
  ],
  hymns: [
    { title: "Dearest Shepherd", url: "/Dearest_Shepherd_Loveworld_Singers_&_Eli_J_#PraiseService_#LIVE.mp3" },
    { title: "No God Greater Than You", url: "/No God Greater Than You [rT5mKXz6iSw].mp3" },
    { title: "Holy Forever", url: "/CeCe_Winans_Holy_Forever_Official_Music_Video_2xcFM9CBiOE.mp3" }
  ],
  anecdote: "I remember my very first sermon. I was so nervous my hands were shaking, but as soon as I opened the Word, I felt a peace that surpassed all understanding. It was then I knew that God's strength is truly made perfect in our weakness."
};

const HEARTFELT_MESSAGES = [
  {
    name: "Pastor Chris Oyakhilome",
    message: "Happy Birthday to a dear son and a great soldier in the army of the Lord. Your passion for the gospel is inspiring. Keep shining!"
  },
  {
    name: "The Deaconry",
    message: "Thank you for your selfless service and leadership. You have been a true shepherd to us all. We love you, Pastor!"
  },
  {
    name: "The Youth Ministry",
    message: "To our mentor and guide, thank you for believing in us and pushing us to be our best for God. Happy Birthday, Pastor Theo!"
  },
  {
    name: "The Choir",
    message: "Your love for worship has transformed our ministry. We celebrate the grace of God upon your life today. Happy Birthday!"
  },
  {
    name: "The Children's Ministry",
    message: "Happy Birthday Pastor! Thank you for teaching us about Jesus and showing us so much love. We pray for you always!"
  },
  {
    name: "The Media Team",
    message: "Your vision for excellence has pushed us to new heights. We are honored to serve under your leadership. Happy Birthday!"
  }
];

const GALLERY_IMAGES = [
  "https://picsum.photos/seed/pastor1/800/600",
  "https://picsum.photos/seed/pastor2/800/600",
  "https://picsum.photos/seed/pastor3/800/600",
  "https://picsum.photos/seed/pastor4/800/600",
  "https://picsum.photos/seed/pastor5/800/600",
  "https://picsum.photos/seed/pastor6/800/600",
];

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'message', label: 'Message' },
  { id: 'verse', label: 'Verse' },
  { id: 'video', label: 'Video' },
  { id: 'favorites', label: 'Favorites' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'prayer', label: 'Prayer' }
];

// --- Components ---

const Fireworks = () => {
  const duration = 15 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

  const interval: any = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // since particles fall down, start a bit higher than random
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);
};

export default function App() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [activeMessageIndex, setActiveMessageIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [playingHymn, setPlayingHymn] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hymnAudioRef = useRef<HTMLAudioElement | null>(null);

  const toggleHymn = (index: number) => {
    if (playingHymn === index) {
      setPlayingHymn(null);
      if (hymnAudioRef.current) {
        hymnAudioRef.current.pause();
      }
    } else {
      setPlayingHymn(index);
      if (hymnAudioRef.current) {
        hymnAudioRef.current.src = PASTOR_FAVORITES.hymns[index].url;
        const playPromise = hymnAudioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(e => {
            if (e.name !== 'AbortError') {
              console.error("Hymn play failed", e);
            }
          });
        }
      }
      // Pause background music if it was playing
      if (isPlaying) {
        setIsPlaying(false);
      }
    }
  };

  const handleReveal = () => {
    setIsRevealed(true);
    setIsPlaying(true);
    Fireworks();
  };

  useEffect(() => {
    if (isRevealed && autoPlay) {
      const timer = setInterval(() => {
        if (SECTIONS[activeSection].id === 'message') {
          setActiveMessageIndex((prev) => {
            if (prev + 1 < HEARTFELT_MESSAGES.length) {
              return prev + 1;
            } else {
              setActiveSection((prevSection) => (prevSection + 1) % SECTIONS.length);
              return 0;
            }
          });
        } else {
          setActiveSection((prev) => (prev + 1) % SECTIONS.length);
        }
      }, 20000);
      return () => clearInterval(timer);
    }
  }, [isRevealed, autoPlay]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => {
          if (e.name !== 'AbortError') {
            console.error("Audio play failed", e);
          }
        });
      }
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (playingHymn !== null && isPlaying) {
      setIsPlaying(false);
    }
  }, [playingHymn, isPlaying]);

  useEffect(() => {
    setActiveMessageIndex(0);
  }, [activeSection]);

  const renderSection = () => {
    const section = SECTIONS[activeSection];
    
    switch (section.id) {
      case 'hero':
        return (
          <motion.section 
            key="hero"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="h-full flex flex-col items-center justify-center text-center p-6 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)] z-1" />
            
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <h2 className="text-xl md:text-3xl text-gold mb-2 tracking-[0.2em] uppercase font-sans">Celebrating</h2>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif gold-gradient mb-6 leading-normal">
                Happy Birthday <br />
                <span className="italic">{PASTOR_NAME}</span> 🎉
              </h1>
              <div className="flex justify-center gap-4">
                <div className="h-[1px] w-12 bg-gold self-center" />
                <Sparkles className="text-gold w-6 h-6" />
                <div className="h-[1px] w-12 bg-gold self-center" />
              </div>
            </motion.div>
          </motion.section>
        );
      case 'message':
        const currentMessage = HEARTFELT_MESSAGES[activeMessageIndex];
        return (
          <motion.section 
            key={`message-${activeMessageIndex}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="h-full flex flex-col justify-center px-6 max-w-4xl mx-auto text-center"
          >
            <div className="flex flex-col items-center gap-6 mb-12">
              <div className="p-4 rounded-full bg-gold/10 border border-gold/20">
                <Heart className="text-gold w-12 h-12" />
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-gold">Birthday Message</h2>
            </div>
            <div className="space-y-6 md:space-y-8 relative group">
              <p className="text-lg sm:text-2xl md:text-4xl font-light italic leading-relaxed text-gray-200 px-4 md:px-12">
                "{currentMessage.message}"
              </p>
              <div className="flex flex-col items-center">
                <div className="h-[1px] w-16 md:w-24 bg-gold/50 mb-4" />
                <p className="text-base md:text-2xl font-serif text-gold tracking-widest uppercase">
                  — {currentMessage.name}
                </p>
              </div>

              {/* Manual Navigation Buttons - Better responsive placement */}
              <div className="flex md:block justify-center gap-4 mt-8 md:mt-0">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMessageIndex((prev) => (prev - 1 + HEARTFELT_MESSAGES.length) % HEARTFELT_MESSAGES.length);
                  }}
                  className="md:absolute md:left-[-60px] md:top-1/2 md:-translate-y-1/2 p-3 rounded-full border border-gold/20 hover:bg-gold/10 transition-colors text-gold z-20"
                  title="Previous Message"
                >
                  <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMessageIndex((prev) => (prev + 1) % HEARTFELT_MESSAGES.length);
                  }}
                  className="md:absolute md:right-[-60px] md:top-1/2 md:-translate-y-1/2 p-3 rounded-full border border-gold/20 hover:bg-gold/10 transition-colors text-gold z-20"
                  title="Next Message"
                >
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>
            </div>
            
            {/* Message Progress Dots - Adjusted position */}
            <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-2">
              {HEARTFELT_MESSAGES.map((_, i) => (
                <div 
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === activeMessageIndex ? 'w-8 bg-gold' : 'w-2 bg-gold/20'}`}
                />
              ))}
            </div>
          </motion.section>
        );
      case 'verse':
        return (
          <motion.section 
            key="verse"
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: -90 }}
            className="h-full flex flex-col items-center justify-center px-6 text-center relative"
          >
            <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
              <Quote className="w-[400px] h-[400px] text-gold" />
            </div>
            <div className="max-w-3xl mx-auto relative z-10">
              <div className="p-6 md:p-12 border border-gold/20 rounded-2xl bg-[#0A0A0A]/80 backdrop-blur-sm">
                <Quote className="text-gold w-8 h-8 md:w-12 md:h-12 mx-auto mb-8 opacity-50" />
                <p className="text-xl md:text-3xl font-serif italic mb-8 leading-relaxed">
                  "{BIBLE_VERSE.text}"
                </p>
                <p className="text-gold tracking-widest uppercase font-bold text-sm md:text-base">
                  — {BIBLE_VERSE.reference}
                </p>
              </div>
            </div>
          </motion.section>
        );
      case 'video':
        return (
          <motion.section 
            key="video"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="h-full flex flex-col justify-center px-6 max-w-5xl mx-auto"
          >
            <div className="flex items-center gap-4 mb-8">
              <PlayCircle className="text-gold w-8 h-8" />
              <h2 className="text-3xl md:text-4xl font-serif">Congregation Video Montage</h2>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-gold/20 shadow-2xl shadow-gold/5">
              <video 
                className="w-full h-full object-cover"
                controls
                poster="https://picsum.photos/seed/videoposter/1280/720"
              >
                <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.section>
        );
      case 'favorites':
        return (
          <motion.section 
            key="favorites"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="h-full flex flex-col justify-center px-6 max-w-6xl mx-auto"
          >
            <div className="flex items-center gap-4 mb-12">
              <BookOpen className="text-gold w-8 h-8" />
              <h2 className="text-3xl md:text-4xl font-serif">Pastor's Favorites</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 overflow-y-auto max-h-[60vh] md:max-h-none pr-2 custom-scrollbar">
              <div className="space-y-6 md:space-y-8">
                <div>
                  <h3 className="text-gold text-base md:text-lg tracking-widest uppercase mb-4 font-bold">Favorite Verses</h3>
                  <div className="space-y-4">
                    {PASTOR_FAVORITES.verses.map((v, i) => (
                      <div key={i} className="p-4 border-l-2 border-gold bg-white/5 rounded-r-xl">
                        <p className="text-base md:text-lg italic mb-2">"{v.text}"</p>
                        <p className="text-gold text-xs md:text-sm font-bold">— {v.ref}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-gold text-base md:text-lg tracking-widest uppercase mb-4 font-bold">Favorite Hymns</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    {PASTOR_FAVORITES.hymns.map((h, i) => (
                      <li key={i} className="flex items-center justify-between gap-3 text-gray-300 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-gold/30 transition-colors">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <Music className="w-4 h-4 text-gold flex-shrink-0" />
                          <span className="truncate text-sm md:text-base">{h.title}</span>
                        </div>
                        <button 
                          onClick={() => toggleHymn(i)}
                          className="text-gold hover:scale-110 transition-transform flex-shrink-0"
                        >
                          {playingHymn === i ? <PauseCircle className="w-6 h-6" /> : <PlayCircle className="w-6 h-6" />}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="p-6 md:p-8 border border-gold/10 rounded-2xl bg-black/40 backdrop-blur-sm relative">
                <Quote className="absolute top-4 right-4 text-gold/10 w-12 h-12" />
                <h3 className="text-gold text-base md:text-lg tracking-widest uppercase mb-6 font-bold">A Ministry Anecdote</h3>
                <p className="text-base md:text-xl text-gray-300 leading-relaxed italic">
                  "{PASTOR_FAVORITES.anecdote}"
                </p>
              </div>
            </div>
          </motion.section>
        );
      case 'gallery':
        return (
          <motion.section 
            key="gallery"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: { opacity: 0 },
              visible: { 
                opacity: 1,
                transition: { staggerChildren: 0.15, delayChildren: 0.2 }
              },
              exit: { opacity: 0 }
            }}
            className="h-full flex flex-col justify-center px-6 max-w-5xl mx-auto"
          >
            <motion.div 
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1 }
              }}
              className="flex items-center justify-between mb-8"
            >
              <div className="flex items-center gap-4">
                <ImageIcon className="text-gold w-8 h-8" />
                <h2 className="text-3xl md:text-4xl font-serif">Cherished Moments</h2>
              </div>
              <div className="hidden md:flex items-center gap-2 text-[10px] text-gold/50 tracking-widest uppercase font-bold">
                <span>{activeGalleryIndex + 1}</span>
                <div className="w-8 h-px bg-gold/20" />
                <span>{GALLERY_IMAGES.length}</span>
              </div>
            </motion.div>

            <div className="flex flex-col gap-6">
              {/* Main Showcase Image */}
              <div className="relative group aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                <AnimatePresence initial={false} custom={direction}>
                  <motion.img
                    key={activeGalleryIndex}
                    src={GALLERY_IMAGES[activeGalleryIndex]}
                    custom={direction}
                    variants={{
                      enter: (direction: number) => ({
                        x: direction > 0 ? 1000 : -1000,
                        opacity: 0,
                        scale: 1.1
                      }),
                      center: {
                        zIndex: 1,
                        x: 0,
                        opacity: 1,
                        scale: 1
                      },
                      exit: (direction: number) => ({
                        zIndex: 0,
                        x: direction < 0 ? 1000 : -1000,
                        opacity: 0,
                        scale: 0.9
                      })
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.4 },
                      scale: { duration: 0.6 }
                    }}
                    className="absolute inset-0 w-full h-full object-cover cursor-zoom-in"
                    onClick={() => setSelectedImage(GALLERY_IMAGES[activeGalleryIndex])}
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                
                {/* Navigation Arrows */}
                <button 
                  onClick={() => {
                    setDirection(-1);
                    setActiveGalleryIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-gold hover:text-black"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={() => {
                    setDirection(1);
                    setActiveGalleryIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-gold hover:text-black"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Overlay Info */}
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="text-gold w-5 h-5 animate-pulse" />
                    <span className="text-xs text-white/80 tracking-widest uppercase font-medium">Moment {activeGalleryIndex + 1}</span>
                  </div>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex justify-center gap-3 overflow-x-auto pb-2 custom-scrollbar">
                {GALLERY_IMAGES.map((src, i) => (
                  <motion.button
                    key={i}
                    variants={{
                      hidden: { y: 20, opacity: 0 },
                      visible: { y: 0, opacity: 1 }
                    }}
                    onClick={() => {
                      setDirection(i > activeGalleryIndex ? 1 : -1);
                      setActiveGalleryIndex(i);
                    }}
                    className={`relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeGalleryIndex === i ? "border-gold scale-105 shadow-lg shadow-gold/20" : "border-transparent opacity-40 hover:opacity-100"
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.section>
        );
      case 'prayer':
        return (
          <motion.section 
            key="prayer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="h-full flex flex-col items-center justify-center px-6 text-center max-w-3xl mx-auto"
          >
            <Pray className="text-gold w-12 h-12 mx-auto mb-8" />
            <h2 className="text-3xl md:text-4xl font-serif mb-8">A Special Prayer</h2>
            <div className="text-xl text-gray-300 italic space-y-4">
              <p>"Heavenly Father, we lift up our Pastor to You today."</p>
              <p>"We thank You for the wisdom, grace, and love You have poured into his life."</p>
              <p>"May his cup overflow with Your blessings, and may his ministry continue to impact generations for Your glory."</p>
              <p className="text-gold font-bold not-italic mt-8 text-2xl">In Jesus' Name, Amen.</p>
            </div>
          </motion.section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-[100dvh] w-screen bg-[#0A0A0A] text-white overflow-hidden flex flex-col">
      <audio ref={audioRef} loop src="/CeCe Winans - Goodness of God (Official Video) [9sE5kEnitqE].mp3" />
      <audio 
        ref={hymnAudioRef} 
        onEnded={() => setPlayingHymn(null)}
      />

      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.div 
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A] p-6 text-center"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mb-8 max-w-md mx-auto"
            >
              <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-gold mx-auto mb-4 animate-pulse" />
              <h1 className="text-3xl md:text-6xl font-serif mb-4 gold-gradient">A Special Surprise Awaits</h1>
              <p className="text-gray-400 text-sm md:text-lg font-light tracking-wide">We have prepared something special to celebrate a truly remarkable leader.</p>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReveal}
              className="group relative px-6 py-3 md:px-8 md:py-4 bg-transparent border-2 border-gold text-gold font-bold text-lg md:text-xl rounded-full overflow-hidden transition-all hover:bg-gold hover:text-black"
            >
              <span className="relative z-10 flex items-center gap-2">
                Click to Reveal the Surprise
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          </motion.div>
        ) : (
          <div className="flex-1 flex flex-col relative h-full">
            {/* Mute Button - Top Right Corner */}
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="fixed top-4 right-4 md:top-8 md:right-8 z-50 p-3 bg-black/40 backdrop-blur-md border border-gold/30 rounded-full text-gold hover:bg-gold/20 transition-all shadow-lg"
              title={isPlaying ? "Mute Music" : "Play Music"}
            >
              {isPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>

            {/* Header / Navigation */}
            <header className="absolute top-0 left-0 w-full z-40 p-4 md:p-6 pr-16 md:pr-24 flex items-center justify-start md:justify-center overflow-x-auto no-scrollbar gap-2 md:gap-4 bg-gradient-to-b from-black/95 to-transparent py-6 md:py-8">
              <div className="flex flex-nowrap gap-2 md:gap-4 px-4 md:px-0">
                {SECTIONS.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => {
                      setActiveSection(index);
                      setAutoPlay(false);
                    }}
                    className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-[10px] md:text-sm font-bold tracking-widest uppercase transition-all border whitespace-nowrap ${
                      activeSection === index 
                        ? "bg-gold text-black border-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]" 
                        : "bg-white/5 text-gold/60 border-white/10 hover:border-gold/50"
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </header>

            {/* Main Content Area */}
            <div className="flex-1 relative overflow-hidden pt-24 pb-8 md:pt-32 md:pb-12">
              <AnimatePresence mode="wait">
                {renderSection()}
              </AnimatePresence>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Full-screen Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-[110]"
            >
              <X className="w-6 h-6" />
            </motion.button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Cherished Moment" 
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
