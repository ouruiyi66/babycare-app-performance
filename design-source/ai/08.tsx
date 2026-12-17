const assetPathPrefix = "https://www.figma.com/api/mcp/asset/d6f39f59-8845-4a81-b08e-8cbf9a222528";
const imgBorderStroke = `${assetPathPrefix}/5f32e.svg`;
const imgCap = `${assetPathPrefix}/7de07.svg`;
const imgCapacity = `${assetPathPrefix}/7ca4e.svg`;
const imgWifi = `${assetPathPrefix}/e5cf7.svg`;
const imgCellularConnection = `${assetPathPrefix}/ed7f6.svg`;
const imgTime = `${assetPathPrefix}/d4080.svg`;
const imgProperty1 = `${assetPathPrefix}/fc5ef.svg`;
const imgProperty1Ai = `${assetPathPrefix}/dacbb.svg`;
const imgProperty1Ai1 = `${assetPathPrefix}/619b7.svg`;
const imgAi = `${assetPathPrefix}/6200f.svg`;
const imgIcon16Px = `${assetPathPrefix}/b805e.svg`;
const imgIcon = `${assetPathPrefix}/70206.svg`;
const imgGroup2053140602 = `${assetPathPrefix}/af2f9.svg`;
const img = `${assetPathPrefix}/ff390.png`;
const imgImage6346677 = `${assetPathPrefix}/437cf.png`;
const imgImage6346678 = `${assetPathPrefix}/a4e87.png`;
const imgGroup2053140584 = `${assetPathPrefix}/1fbc3.svg`;
const img1 = `${assetPathPrefix}/048a4.svg`;

type ComponentProps = {
  className?: string;
  propValue?: "light";
  propValue1?: "无icon";
  propValue2?: "无标题";
  propValue3?: "无icon";
};

function Component({ className, propValue = "light", propValue1 = "无icon", propValue2 = "无标题", propValue3 = "无icon" }: ComponentProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[375px]"} data-node-id="1:590">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1:591">
        <div className="h-[44px] relative shrink-0 w-full" data-node-id="1:592" data-name="➤Status Bar">
          <div className="absolute contents right-[24px] top-[17px]" data-node-id="1:593" data-name="Battery">
            <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="1:594" data-name="Border (Stroke)">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
            </div>
            <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="1:595" data-name="Cap">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
            </div>
            <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="1:596" data-name="Capacity">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
            </div>
          </div>
          <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="1:597" data-name="Wifi">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
          </div>
          <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="1:598" data-name="Cellular Connection">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
          </div>
          <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="1:599" data-name="Time Style">
            <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="1:600" data-name="Time">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type Icon24PxProps = {
  className?: string;
  property1?: "关闭" | "ai-历史对话及管理侧边栏" | "ai-新建对话";
};

function Icon24Px({ className, property1 = "ai-历史对话及管理侧边栏" }: Icon24PxProps) {
  const isAi = property1 === "ai-历史对话及管理侧边栏";
  const isAi1 = property1 === "ai-新建对话";
  return (
    <div className={className || "relative size-[24px]"} id={isAi1 ? "node-1_220" : isAi ? "node-1_215" : "node-1_212"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isAi1 ? imgProperty1Ai1 : isAi ? imgProperty1Ai : imgProperty1} />
    </div>
  );
}

function Ai({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] relative w-[375px]"} data-node-id="1:3110" data-name="AI背景">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAi} />
    </div>
  );
}

type Ai1Props = {
  className?: string;
  property1?: "上滑";
  propValue?: "light";
};

function Ai1({ className, property1 = "上滑", propValue = "light" }: Ai1Props) {
  return (
    <div className={className || "h-[119px] overflow-clip relative w-[375px]"} data-node-id="1:3425">
      <Ai className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <div className="absolute content-stretch flex gap-[20px] items-center left-[179px] top-[65px]" data-node-id="1:3442">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="1:3443">
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3444" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3445" data-name="background" />
            <Icon24Px className="absolute left-[19px] size-[24px] top-[11px]" />
          </div>
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3447" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3448" data-name="background" />
            <Icon24Px className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" property1="ai-新建对话" />
          </div>
        </div>
        <Icon24Px className="relative shrink-0 size-[24px]" property1="关闭" />
      </div>
      <Component className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" />
    </div>
  );
}

function Icon16Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="1:1717" data-name="icon_16px/四角星">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px} />
    </div>
  );
}

type Icon24PxAiProps = {
  className?: string;
  property1?: "发送";
};

function Icon24PxAi({ className, property1 = "发送" }: Icon24PxAiProps) {
  return (
    <div className={className || "bg-[#111] relative rounded-[66.667px] size-[24px]"} data-node-id="1:3148">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[16px] top-1/2" data-node-id="1:3149">
        <div className="-scale-y-100 flex-none">
          <div className="relative size-[16px]" data-name="功能icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon16Px1({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="52:16824" data-name="icon_16px/切换">
      <div className="absolute h-[11px] left-[1.8px] top-[2.5px] w-[12.4px]" data-node-id="52:16838">
        <div className="absolute inset-[-3.98%_0]">
          <img alt="" className="block max-w-none size-full" src={imgGroup2053140602} />
        </div>
      </div>
    </div>
  );
}

export default function Component08() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="131:41469" data-name="08">
      <Ai className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <div className="absolute bottom-0 h-[336px] left-0 w-[375px]" data-node-id="131:41471" data-name="键盘">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[242.65%] left-0 max-w-none top-[-142.6%] w-full" src={img} />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[336px] h-[150px] left-1/2 overflow-clip w-[375px]" data-node-id="131:41472" data-name="ai-语音-文字输入唤起键盘/多宝宝/输入后">
        <div className="absolute h-[150px] left-0 top-0 w-[375px]" data-node-id="131:41473">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140584} />
        </div>
        <div className="-translate-x-1/2 absolute bottom-0 h-[150px] left-1/2 w-[375px]" data-node-id="131:41480" data-name="底部光影">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
        </div>
        <a className="absolute bg-[rgba(255,255,255,0.6)] content-stretch cursor-pointer flex gap-[12px] items-center left-[20px] px-[12px] py-[10px] rounded-[26px] top-[20px]" data-node-id="131:41483">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="131:41484">
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] text-left whitespace-nowrap" data-node-id="131:41485">
              <p className="leading-[1.5]">为</p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative rounded-[18px] shrink-0" data-node-id="131:41486">
              <div className="border border-solid border-white relative rounded-[122.5px] shrink-0 size-[18px]" data-node-id="131:41487" data-name="image 6346677">
                <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[122.5px]">
                  <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                    <img alt="" className="absolute h-[107.66%] left-[-6.54%] max-w-none top-[-4.84%] w-[113.9%]" src={imgImage6346677} />
                  </div>
                  <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                    <img alt="" className="absolute left-[-20.64%] max-w-none size-[140.55%] top-[-7.85%]" src={imgImage6346678} />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] text-left whitespace-nowrap" data-node-id="131:41488">
                <p className="leading-[1.5]">兜兜宝宝</p>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] text-left whitespace-nowrap" data-node-id="131:41489">
              <p className="leading-[1.5]">咨询</p>
            </div>
          </div>
          <Icon16Px1 className="relative shrink-0 size-[16px]" />
        </a>
        <div className="absolute h-[60px] left-[20px] top-[70px] w-[335px]" data-node-id="131:41491" data-name="Input">
          <div className="absolute bg-white inset-0 rounded-[32px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)]" data-node-id="131:41492" data-name="底色" />
          <div className="absolute border-[#a6ccfe] border-[1.6px] border-solid inset-0 rounded-[32px]" data-node-id="131:41493" data-name="描边" />
          <div className="absolute bottom-[30%] content-stretch flex items-center left-[18px] top-[30%]" data-node-id="131:41494">
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] max-w-[259px] not-italic relative shrink-0 text-[#a2a2a2] text-[16px] whitespace-nowrap" data-node-id="131:41495">
              <p className="leading-[1.5]">想聊什么都可以和我说～</p>
            </div>
          </div>
          <Icon24PxAi className="absolute aspect-[24/24] bg-[#111] left-[87.46%] right-[5.37%] rounded-[66.667px] top-[18px]" />
        </div>
      </div>
      <div className="absolute border border-solid border-white content-stretch flex gap-[10px] items-center left-[20px] pl-[16px] pr-[20px] py-[12px] rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] top-[206px]" data-node-id="131:41498" style={{ backgroundImage: "linear-gradient(133.11041651943032deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
        <Icon16Px className="relative shrink-0 size-[16px]" />
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:41500">
          请帮我打开开启舒睡模式
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[8px] items-center left-[20px] top-[260px]" data-node-id="131:41501">
        <div className="border border-solid border-white content-stretch flex gap-[10px] items-center pl-[16px] pr-[20px] py-[12px] relative rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0" data-node-id="131:41502" style={{ backgroundImage: "linear-gradient(126.12964425543413deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:41504">
            看看宝宝在干嘛?
          </p>
        </div>
        <div className="border border-solid border-white content-stretch flex gap-[10px] items-center pl-[16px] pr-[20px] py-[12px] relative rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0" data-node-id="131:41505" style={{ backgroundImage: "linear-gradient(119.91681063241515deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:41507">
            摸一摸松果
          </p>
        </div>
      </div>
      <div className="absolute border border-solid border-white content-stretch flex gap-[8px] items-center left-[20px] pl-[16px] pr-[20px] py-[12px] rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] top-[152px]" data-node-id="131:41508" style={{ backgroundImage: "linear-gradient(134.01466550818253deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
        <Icon16Px className="relative shrink-0 size-[16px]" />
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:41510">
          3月龄宝宝需要注意什么？
        </p>
      </div>
      <Ai1 className="-translate-x-1/2 absolute h-[119px] left-1/2 overflow-clip top-0 w-[375px]" />
    </div>
  );
}
