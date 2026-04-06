import React from 'react';
import { ChatInterface } from '../components/ChatInterface';
import { AudioPlayer } from '../components/AudioPlayer';
export function Chat() {
  return <div className="px-4 pt-2 pb-6 flex flex-col h-full">
      <h1 className="text-2xl font-bold text-[#1E40AF] mb-4 mt-2">
        Questions & Réponses
      </h1>
      <AudioPlayer audioSrc="https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-10.mp3" title="Écouter les instructions pour poser vos questions" />
      <div className="flex-1 mt-4">
        <ChatInterface />
      </div>
    </div>;
}