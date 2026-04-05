import React, { useRef, useState } from 'react';
import { UploadCloud, Loader2, CheckCircle2 } from 'lucide-react';
import { uploadDataset } from '../lib/api';

interface DataUploaderProps {
 onUploadSuccess: () => void;
}

export default function DataUploader({ onUploadSuccess }: DataUploaderProps) {
 const fileInputRef = useRef<HTMLInputElement>(null);
 const [isUploading, setIsUploading] = useState(false);
 const [success, setSuccess] = useState(false);

 const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
 const file = e.target.files?.[0];
 if (!file) return;

 setIsUploading(true);
 setSuccess(false);

 const reader = new FileReader();
 reader.onload = async (event) => {
 try {
 const fileData = event.target?.result as string; 
 
 await uploadDataset({ 
 filename: file.name, 
 file_data: fileData 
 });

 setIsUploading(false);
 setSuccess(true);
 onUploadSuccess();

 // Reset success state
 setTimeout(() => setSuccess(false), 3000);
 } catch (err) {
 console.error("Upload failed", err);
 setIsUploading(false);
 alert("Failed to upload dataset. Check format constraints.");
 }
 };
 // read as DataURL to convert to base64
 reader.readAsDataURL(file);
 
 // Clear the input
 if (fileInputRef.current) {
 fileInputRef.current.value ="";
 }
 };

 return (
 <div className="flex items-center">
 <input 
 type="file"
 accept=".csv, .xls, .xlsx"
 className="hidden"
 ref={fileInputRef} 
 onChange={handleFileChange} 
 />
 
 <button 
 onClick={() => fileInputRef.current?.click()}
 disabled={isUploading || success}
 className={`inline-flex items-center gap-2 px-3 lg:px-4 py-2 lg:py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 shadow-sm
 ${success ? 'bg-badge-bg text-icon-blue border border-emerald-200' : 
 'bg-card-bg text-base-text/70 hover:bg-base-bg :bg-base-bg border border-base-text/20 hover:shadow'}`}
 >
 {isUploading ? (
 <Loader2 size={16} className="animate-spin text-accent"/>
 ) : success ? (
 <CheckCircle2 size={16} className="text-emerald-500"/>
 ) : (
 <UploadCloud size={16} className="text-accent"/>
 )}
 
 <span className="hidden sm:inline">
 {isUploading ?"Uploading...": success ?"Loaded!":"Upload Dataset"}
 </span>
 </button>
 </div>
 );
}
