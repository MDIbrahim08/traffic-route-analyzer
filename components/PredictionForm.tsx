"use client"

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';

const formSchema = z.object({
  area: z.string().min(1, "Area is required"),
  road: z.string().min(1, "Road name is required"),
  weather: z.string().min(1, "Weather condition is required"),
  incidents: z.number().min(0).max(10),
  publicTransport: z.number().min(0).max(100),
  parking: z.number().min(0).max(100),
  day: z.number().min(1).max(31),
  month: z.string().min(1, "Month is required"),
  weekday: z.string().min(1, "Weekday is required"),
  isWeekend: z.boolean().default(false),
});

export type PredictionInputs = z.infer<typeof formSchema>;

interface PredictionFormProps {
  onSubmit: (data: PredictionInputs) => void;
  isLoading: boolean;
  submitLabel?: string;
}

const areas = ["Silk Board", "KR Puram", "Hebbal", "Marathahalli", "Electronic City", "Whitefield", "Koramangala", "Indiranagar", "MG Road", "Bannerghatta Road"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function PredictionForm({ onSubmit, isLoading, submitLabel = "Predict Volume" }: PredictionFormProps) {
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<PredictionInputs>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      area: "",
      road: "",
      weather: "",
      month: "",
      weekday: "",
      incidents: 0,
      publicTransport: 30,
      parking: 50,
      isWeekend: false,
      day: 1
    }
  });

  const publicTransport = watch('publicTransport');
  const parking = watch('parking');

  const inputStyles = "w-full bg-[#0F172A] border border-[rgba(255,255,255,0.1)] rounded-[10px] text-[#F8FAFC] px-[14px] py-[10px] text-[14px] focus:outline-none focus:border-[#3B82F6] focus:ring-[3px] focus:ring-[rgba(59,130,246,0.15)] transition-all";
  const labelStyles = "block text-[#94A3B8] text-[13px] font-medium mb-[6px]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      
      <div className="space-y-4">
        {/* Area Dropdown */}
        <div>
          <label className={labelStyles}>Location Area</label>
          <select 
            {...register('area')}
            className={inputStyles}
          >
            <option value="" disabled>Select an area</option>
            {areas.map(area => <option key={area} value={area}>{area}</option>)}
          </select>
          {errors.area && <p className="text-[#EF4444] text-[12px] mt-1">{errors.area.message}</p>}
        </div>

        {/* Road Input */}
        <div>
          <label className={labelStyles}>Road/Intersection Name</label>
          <input 
            placeholder="e.g. Outer Ring Road, 100ft road" 
            {...register('road')} 
            className={inputStyles}
          />
          {errors.road && <p className="text-[#EF4444] text-[12px] mt-1">{errors.road.message}</p>}
        </div>

        {/* Weather condition */}
        <div>
          <label className={labelStyles}>Weather Condition</label>
          <select 
            {...register('weather')}
            className={inputStyles}
          >
            <option value="" disabled>Select weather</option>
            {['Clear', 'Rainy', 'Foggy', 'Cloudy'].map(w => <option key={w} value={w}>{w}</option>)}
          </select>
          {errors.weather && <p className="text-[#EF4444] text-[12px] mt-1">{errors.weather.message}</p>}
        </div>

        {/* Incidents */}
        <div>
          <label className={labelStyles}>Incident Reports (0-10)</label>
          <input 
            type="number" min="0" max="10" 
            {...register('incidents', { valueAsNumber: true })} 
            className={inputStyles}
          />
          {errors.incidents && <p className="text-[#EF4444] text-[12px] mt-1">{errors.incidents.message}</p>}
        </div>

        {/* Sliders */}
        <div className="space-y-5 pt-2">
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-[#94A3B8] text-[13px] font-medium m-0">Public Transport Usage</label>
              <span className="bg-[#3B82F6]/20 text-[#3B82F6] text-[12px] px-2 py-0.5 rounded-full font-semibold">{publicTransport}%</span>
            </div>
            <Slider 
              max={100} step={1} 
              value={[publicTransport]} 
              onValueChange={(val: any) => setValue('publicTransport', val[0])}
              className="[&>.relative>.absolute]:bg-[#3B82F6] [&>.relative>.block]:bg-[#3B82F6] [&>.relative>.block]:border-[#2563EB]"
            />
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-[#94A3B8] text-[13px] font-medium m-0">Parking Usage</label>
              <span className="bg-[#3B82F6]/20 text-[#3B82F6] text-[12px] px-2 py-0.5 rounded-full font-semibold">{parking}%</span>
            </div>
            <Slider 
              max={100} step={1} 
              value={[parking]} 
              onValueChange={(val: any) => setValue('parking', val[0])}
              className="[&>.relative>.absolute]:bg-[#3B82F6] [&>.relative>.block]:bg-[#3B82F6] [&>.relative>.block]:border-[#2563EB]"
            />
          </div>
        </div>

        {/* Date time block */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelStyles}>Day (1-31)</label>
            <input 
              type="number" min="1" max="31" 
              {...register('day', { valueAsNumber: true })} 
              className={inputStyles}
            />
            {errors.day && <p className="text-[#EF4444] text-[12px] mt-1">{errors.day.message}</p>}
          </div>
          <div>
            <label className={labelStyles}>Month</label>
            <select {...register('month')} className={inputStyles}>
              <option value="" disabled>Month</option>
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            {errors.month && <p className="text-[#EF4444] text-[12px] mt-1">{errors.month.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelStyles}>Weekday</label>
            <select {...register('weekday')} className={inputStyles}>
              <option value="" disabled>Day</option>
              {weekdays.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.weekday && <p className="text-[#EF4444] text-[12px] mt-1">{errors.weekday.message}</p>}
          </div>
          <div className="flex flex-col justify-end">
            <div className="flex items-center space-x-2 h-10 mb-1">
              <Checkbox 
                id="isWeekend" 
                checked={watch('isWeekend')}
                onCheckedChange={(checked) => setValue('isWeekend', checked as boolean)}
                className="border-[rgba(255,255,255,0.2)] data-[state=checked]:bg-[#3B82F6] data-[state=checked]:border-[#3B82F6]"
              />
              <label htmlFor="isWeekend" className="text-[#F8FAFC] text-[14px]">Is Weekend</label>
            </div>
          </div>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-[#3B82F6] hover:bg-[#2563EB] active:scale-[0.98] text-white font-semibold text-[15px] py-[12px] px-[24px] rounded-[10px] transition-all flex justify-center items-center gap-2 mt-4"
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
        {isLoading ? "Running Inference..." : submitLabel}
      </button>
    </form>
  );
}
