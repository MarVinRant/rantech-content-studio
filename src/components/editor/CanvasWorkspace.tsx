import { useLayoutEffect, useRef } from 'react';
import type { CSSProperties,RefObject } from 'react';
import { X } from 'lucide-react';
import { SocialCanvas } from '../../templates';
import type { Slide,StudioProject } from '../../types';
import { CanvasToolbar } from './CanvasToolbar';

function centerStage(stage:HTMLDivElement|null){
 if(!stage)return;
 stage.scrollLeft=Math.max(0,(stage.scrollWidth-stage.clientWidth)/2);
 stage.scrollTop=Math.max(0,(stage.scrollHeight-stage.clientHeight)/2);
}

export function CanvasWorkspace({current,active,index,size,scale,percent,full,canvasRef,setZoom,openFullscreen,closeFullscreen}:{current:StudioProject;active:Slide;index:number;size:{width:number;height:number};scale:number;percent:number;full:boolean;canvasRef:RefObject<HTMLDivElement|null>;setZoom:(zoom:number|null)=>void;openFullscreen:()=>void;closeFullscreen:()=>void}){
 const editorStageRef=useRef<HTMLDivElement|null>(null);
 const fullscreenStageRef=useRef<HTMLDivElement|null>(null);
 useLayoutEffect(()=>{
  centerStage(editorStageRef.current);
  centerStage(fullscreenStageRef.current);
 },[active.id,full,scale,size.height,size.width]);
 const canvasDimensions={'--canvas-w':`${size.width}px`,'--canvas-h':`${size.height}px`} as CSSProperties;
 return <><section className="preview-area"><div className="preview-stage" ref={editorStageRef}><div className="canvas-scaler manual" style={{...canvasDimensions,'--manual-scale':scale} as CSSProperties}><SocialCanvas project={current} slide={active} index={index} exportRef={canvasRef}/></div></div><CanvasToolbar scale={scale} percent={percent} setZoom={setZoom} openFullscreen={openFullscreen}/></section>{full&&<div className="fullscreen-preview" role="dialog" aria-modal="true" aria-label="Preview em tela cheia"><button className="close-full" onClick={closeFullscreen}><X/>Fechar <kbd>ESC</kbd></button><div className="full-stage" ref={fullscreenStageRef}><div className="canvas-scaler manual" style={{...canvasDimensions,'--manual-scale':Math.min((innerWidth-64)/size.width,(innerHeight-64)/size.height)} as CSSProperties}><SocialCanvas project={current} slide={active} index={index}/></div></div></div>}</>;
}
