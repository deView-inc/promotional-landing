import {Sparkles} from 'lucide-react'

export const CodeBody = () => {
  return (
    <div className="min-h-[210px] px-3.5 py-4 font-mono text-[12.5px] leading-[1.85]">
      <div>
        <span className="text-[#5a636d]">1</span>{' '}
        <span className="text-ring">function</span>{' '}
        <span className="text-primary">twoSum</span>(nums, target) {'{'}
      </div>

      <div>
        <span className="text-[#5a636d]">2</span>{'    '}
        <span className="text-ring">const</span> seen ={' '}
        <span className="text-ring">new</span>{' '}
        <span className="text-foreground-light">Map</span>();
      </div>

      <div>
        <span className="text-[#5a636d]">3</span>{'    '}
        <span className="text-ring">for</span> (
        <span className="text-ring">let</span> i = <span className="text-destructive">0</span>;
        i &lt; nums.length; i++) {'{'}
      </div>

      <div>
        <span className="text-[#5a636d]">4</span>{'      '}
        <span className="text-ring">const</span> need = target - nums[i];
        <span className="ml-0.5 inline-block h-[15px] w-0.5 translate-y-[3px] animate-blink bg-primary animate-blink-caret" />
      </div>

      <div>
        <span className="text-[#5a636d]">5</span>{'      '}
        {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
        <span className="text-[#5a636d]">// [Марк] тут проверь seen.has(need)</span>
      </div>

      <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg border border-[rgba(167,139,250,0.3)] bg-[rgba(167,139,250,0.12)] px-2.5 py-1 text-[11px] text-[#c9b8ff]">
        <Sparkles  size={12} />
        Подсказка ИИ · видят все
      </div>
    </div>
  );
};