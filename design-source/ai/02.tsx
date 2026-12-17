const assetPathPrefix = "https://www.figma.com/api/mcp/asset/ab2327fa-8447-4d50-8cf0-3fe42e99044b";
const imgBorderStroke = `${assetPathPrefix}/5f32e.svg`;
const imgCap = `${assetPathPrefix}/7de07.svg`;
const imgCapacity = `${assetPathPrefix}/7ca4e.svg`;
const imgWifi = `${assetPathPrefix}/e5cf7.svg`;
const imgCellularConnection = `${assetPathPrefix}/ed7f6.svg`;
const imgTime = `${assetPathPrefix}/d4080.svg`;
const imgProperty1 = `${assetPathPrefix}/fc5ef.svg`;
const imgProperty1Ai = `${assetPathPrefix}/dacbb.svg`;
const imgProperty1Ai1 = `${assetPathPrefix}/619b7.svg`;
const imgProperty2 = `${assetPathPrefix}/aeb84.svg`;
const imgAi = `${assetPathPrefix}/6200f.svg`;
const imgGroup2053140584 = `${assetPathPrefix}/ccf9a.svg`;
const img = `${assetPathPrefix}/e9465.svg`;
const imgFrame2116769502 = `${assetPathPrefix}/d9379.svg`;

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

type AiProps = {
  className?: string;
  property1?: "默认";
  propValue?: "light";
};

function Ai({ className, property1 = "默认", propValue = "light" }: AiProps) {
  return (
    <div className={className || "h-[119px] overflow-clip relative w-[375px]"} data-node-id="1:3414">
      <div className="absolute content-stretch flex gap-[20px] items-center left-[179px] top-[65px]" data-node-id="1:3415">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="1:3416">
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3417" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3418" data-name="background" />
            <Icon24Px className="absolute left-[19px] size-[24px] top-[11px]" />
          </div>
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3420" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3421" data-name="background" />
            <Icon24Px className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" property1="ai-新建对话" />
          </div>
        </div>
        <Icon24Px className="relative shrink-0 size-[24px]" property1="关闭" />
      </div>
      <Component className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" />
    </div>
  );
}

type Icon24PxAiProps = {
  className?: string;
  property1?: "暂停";
};

function Icon24PxAi({ className, property1 = "暂停" }: Icon24PxAiProps) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:3153">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty2} />
    </div>
  );
}

type Component1Props = {
  className?: string;
  property1?: "无btn";
  propValue?: "light";
  satus?: "defalt";
};

function Component1({ className, property1 = "无btn", propValue = "light", satus = "defalt" }: Component1Props) {
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[375px]"} data-node-id="1:90">
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="1:91">
        <div className="h-[34px] relative shrink-0 w-full" data-node-id="1:92" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I1:92;1:726" />
        </div>
      </div>
    </div>
  );
}

function Ai1({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] relative w-[375px]"} data-node-id="1:3110" data-name="AI背景">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAi} />
    </div>
  );
}

export default function Component02() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="131:40458" data-name="02">
      <Ai1 className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <div className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 overflow-clip w-[375px]" data-node-id="131:40460" data-name="ai-语音">
        <div className="absolute h-[128px] left-[0.48px] top-[-0.22px] w-[375px]" data-node-id="131:40461">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140584} />
        </div>
        <div className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 w-[375px]" data-node-id="131:40468" data-name="底部光影">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <Component1 className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" />
        <div className="absolute contents left-[20px] top-[24px]" data-node-id="131:40472">
          <div className="-translate-x-1/2 absolute bg-white h-[60px] left-1/2 rounded-[32px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)] top-[24px] w-[335px]" data-node-id="131:40473" data-name="底色" />
          <div className="-translate-x-1/2 absolute border-[#a6ccfe] border-[1.6px] border-solid h-[60px] left-1/2 rounded-[32px] top-[24px] w-[335px]" data-node-id="131:40474" data-name="描边" />
          <div className="absolute content-stretch flex items-center left-[38px] top-[42px]" data-node-id="131:40475">
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] max-w-[259px] not-italic relative shrink-0 text-[#b8b8b8] text-[16px] whitespace-nowrap" data-node-id="131:40476">
              <p className="leading-[1.5]">想聊什么都可以和我说～</p>
            </div>
          </div>
          <Icon24PxAi className="absolute left-[313px] size-[24px] top-[42px]" />
        </div>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[1.5] left-[187.5px] not-italic text-[#999] text-[12px] text-center top-[131px] w-[343px]" data-node-id="131:40479">
        9:20
      </p>
      <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex items-start left-[183px] p-[16px] rounded-bl-[24px] rounded-br-[24px] rounded-tl-[24px] rounded-tr-[4px] top-[169px]" data-node-id="131:40480">
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#506083] text-[16px] whitespace-nowrap" data-node-id="131:40481">
          看看能帮助做什么？
        </p>
      </div>
      <div className="absolute border border-solid border-white content-stretch flex flex-col items-center left-[16px] p-[16px] rounded-bl-[24px] rounded-br-[24px] rounded-tl-[4px] rounded-tr-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] top-[241px] w-[60px]" data-node-id="131:40482" style={{ backgroundImage: "linear-gradient(101.5489562121517deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
        <div className="h-[24px] relative shrink-0 w-[28px]" data-node-id="131:40483">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[4px] left-1/2 top-1/2 w-[28px]" data-node-id="131:40484">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769502} />
          </div>
        </div>
      </div>
      <Ai className="-translate-x-1/2 absolute h-[119px] left-1/2 overflow-clip top-0 w-[375px]" />
    </div>
  );
}
