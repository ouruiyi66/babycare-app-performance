const assetPathPrefix = "https://www.figma.com/api/mcp/asset/8fee790f-7f70-4a73-b32d-d698e23dcea7";
const imgBorderStroke = `${assetPathPrefix}/5f32e.svg`;
const imgCap = `${assetPathPrefix}/7de07.svg`;
const imgCapacity = `${assetPathPrefix}/7ca4e.svg`;
const imgWifi = `${assetPathPrefix}/e5cf7.svg`;
const imgCellularConnection = `${assetPathPrefix}/ed7f6.svg`;
const imgTime = `${assetPathPrefix}/d4080.svg`;
const imgProperty1 = `${assetPathPrefix}/fc5ef.svg`;
const imgProperty1Ai = `${assetPathPrefix}/dacbb.svg`;
const imgProperty1Ai1 = `${assetPathPrefix}/619b7.svg`;
const imgProperty2 = `${assetPathPrefix}/57222.svg`;
const imgIcon16Px = `${assetPathPrefix}/b805e.svg`;
const imgAi = `${assetPathPrefix}/6200f.svg`;
const imgImage6346920 = `${assetPathPrefix}/24d70.png`;
const imgImage6346921 = `${assetPathPrefix}/21700.png`;
const imgAi1 = `${assetPathPrefix}/f696c.png`;
const imgImage37 = `${assetPathPrefix}/199fa.png`;
const imgImage38 = `${assetPathPrefix}/39dfa.png`;
const imgEllipse251405 = `${assetPathPrefix}/a191b.svg`;
const imgEllipse251397 = `${assetPathPrefix}/5c1d0.svg`;
const imgEllipse251430 = `${assetPathPrefix}/efda9.svg`;
const imgImage6346919 = `${assetPathPrefix}/0f663.svg`;
const imgGroup2053140532 = `${assetPathPrefix}/bd6d1.svg`;
const imgRectangle346242063 = `${assetPathPrefix}/98f6c.svg`;
const imgGroup2053140584 = `${assetPathPrefix}/ccf9a.svg`;
const img = `${assetPathPrefix}/e9465.svg`;
const imgIcon28 = `${assetPathPrefix}/ade97.svg`;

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

type Icon28Props = {
  className?: string;
  property1?: "语音";
};

function Icon28({ className, property1 = "语音" }: Icon28Props) {
  return (
    <div className={className || "relative size-[28px]"} data-node-id="1:3118">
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

function Icon16Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="1:1717" data-name="icon_16px/四角星">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px} />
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

export default function Component07() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="131:40395" data-name="07">
      <Ai1 className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <div className="absolute h-[664px] left-0 top-0 w-[375px]" data-node-id="131:40397" data-name="IP+云">
        <div className="absolute contents left-[-89.96px] top-[204px]" data-node-id="131:40398" data-name="云层">
          <div className="absolute flex h-[51.482px] items-center justify-center left-[307.69px] top-[379.2px] w-[61.701px]" data-node-id="131:40399">
            <div className="flex-none rotate-[35.7deg]">
              <div className="h-[18.197px] relative w-[62.902px]">
                <div className="absolute inset-[-52.21%_-15.1%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse251405} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[282px] left-[68.88px] top-[204px] w-[428px]" data-node-id="131:40400">
            <div className="absolute inset-[-88.65%_-58.41%]">
              <img alt="" className="block max-w-none size-full" src={imgEllipse251397} />
            </div>
          </div>
          <div className="absolute h-[242px] left-[68.88px] top-[244px] w-[428px]" data-node-id="131:40401">
            <div className="absolute inset-[-82.64%_-46.73%]">
              <img alt="" className="block max-w-none size-full" src={imgEllipse251430} />
            </div>
          </div>
          <div className="absolute h-[263.984px] left-[-81.4px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-9.117px_56.232px] mask-size-[529.097px_331.177px] top-[250.48px] w-[493.971px]" data-node-id="131:40403" style={{ maskImage: `url("${imgImage6346919}")` }} data-name="image 6346919">
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
            </div>
          </div>
          <div className="absolute h-[263.984px] left-[-81.4px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-9.117px_56.232px] mask-size-[529.097px_331.177px] top-[250.48px] w-[493.971px]" data-node-id="131:40404" style={{ maskImage: `url("${imgImage6346919}")` }} data-name="image 6346920">
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346921} />
            </div>
          </div>
          <div className="absolute h-[169.945px] left-[-81.37px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-9.152px_-72.482px] mask-size-[529.097px_331.177px] top-[379.2px] w-[450.762px]" data-node-id="131:40405" style={{ maskImage: `url("${imgImage6346919}")` }}>
            <div className="absolute inset-[-13.36%_-5.04%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup2053140532} />
            </div>
          </div>
          <div className="-translate-x-1/2 absolute h-[409px] left-[calc(50%-2px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-45.019px_-123.965px] mask-size-[529.097px_331.177px] top-[430.68px] w-[462px]" data-node-id="131:40409" style={{ maskImage: `url("${imgImage6346919}")` }}>
            <div className="absolute inset-[-10.95%_-9.7%]">
              <img alt="" className="block max-w-none size-full" src={imgRectangle346242063} />
            </div>
          </div>
        </div>
        <div className="absolute h-[226px] left-[147px] top-[224px] w-[234px]" data-node-id="131:40410" data-name="IP">
          <div className="absolute h-[221px] left-0 top-0 w-[228px]" data-node-id="131:40411" data-name="AI背景 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAi1} />
          </div>
        </div>
      </div>
      <div className="absolute h-[144px] left-[24px] top-[164px] w-[192px]" data-node-id="131:40412" data-name="欢迎语">
        <div className="absolute h-[84px] left-[-4.85px] top-[4px] w-[179.963px]" data-node-id="131:40413" data-name="问候">
          <div className="absolute contents left-[0.1px] top-[2px]" data-node-id="131:40414" data-name="阿贝贝">
            <div className="absolute contents left-[0.1px] top-[42.34px]" data-node-id="131:40415" data-name="Mask group">
              <div className="absolute h-[40.92px] left-[0.1px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[178px_40.92px] top-[42.34px] w-[178px]" data-node-id="131:40417" style={{ maskImage: `url("${imgImage37}")` }} data-name="image 37">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[287.07%] left-[-11.6%] max-w-none top-[-96.04%] w-[122.42%]" src={imgImage38} />
                </div>
              </div>
              <div className="absolute bg-[#111] h-[36.496px] left-[74.2px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-74.098px_-5.529px] mask-size-[178px_40.92px] top-[47.87px] w-[98.428px]" data-node-id="131:40418" style={{ maskImage: `url("${imgImage37}")` }} />
            </div>
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['FZLanTingHei-B-GBK:Regular'] leading-[36px] left-[34.85px] not-italic text-[28px] text-black text-center top-[2px] whitespace-nowrap" data-node-id="131:40419">
              Hi~
            </p>
          </div>
          <div className="absolute bg-[#f3f7fc] h-[4.565px] left-[62.85px] top-[53px] w-[1.749px]" data-node-id="131:40422" />
        </div>
        <p className="[word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[23px] left-[3.15px] not-italic text-[#7483a4] text-[14px] top-[95.75px] whitespace-nowrap" data-node-id="131:40423">
          陪你守护宝宝每一天～
        </p>
      </div>
      <div className="absolute border border-solid border-white content-stretch flex gap-[10px] items-center left-[20px] pl-[16px] pr-[20px] py-[12px] rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] top-[564px]" data-node-id="131:40424" style={{ backgroundImage: "linear-gradient(133.11041651943032deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
        <Icon16Px className="relative shrink-0 size-[16px]" />
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:40426">
          请帮我打开开启舒睡模式
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[8px] items-center left-[20px] top-[618px]" data-node-id="131:40427">
        <div className="border border-solid border-white content-stretch flex gap-[10px] items-center pl-[16px] pr-[20px] py-[12px] relative rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0" data-node-id="131:40428" style={{ backgroundImage: "linear-gradient(126.12964425543413deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:40430">
            看看宝宝在干嘛?
          </p>
        </div>
        <div className="border border-solid border-white content-stretch flex gap-[10px] items-center pl-[16px] pr-[20px] py-[12px] relative rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0" data-node-id="131:40431" style={{ backgroundImage: "linear-gradient(119.91681063241515deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:40433">
            摸一摸松果
          </p>
        </div>
      </div>
      <div className="absolute border border-solid border-white content-stretch flex gap-[8px] items-center left-[20px] pl-[16px] pr-[20px] py-[12px] rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] top-[510px]" data-node-id="131:40434" style={{ backgroundImage: "linear-gradient(128.9139390555656deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
        <Icon16Px className="relative shrink-0 size-[16px]" />
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:40436">
          看看能帮助做什么？
        </p>
      </div>
      <div className="absolute bg-[red] h-[60px] left-[20px] opacity-20 top-[708px] w-[259px]" data-node-id="131:40437" />
      <div className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 overflow-clip w-[375px]" data-node-id="131:40438" data-name="ai-语音">
        <div className="absolute h-[128px] left-[0.48px] top-[-0.22px] w-[375px]" data-node-id="I131:40438;5352:68796">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140584} />
        </div>
        <div className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 w-[375px]" data-node-id="I131:40438;5474:62761" data-name="底部光影">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <Component1 className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" />
        <div className="absolute h-[60px] left-[20px] top-[24px] w-[335px]" data-node-id="I131:40438;6247:38006" data-name="Input">
          <div className="absolute contents inset-[0_0_0_82.09%]" data-node-id="I131:40438;6247:38006;6247:34008">
            <div className="absolute flex inset-[0_0_0_82.09%] items-center justify-center" data-node-id="I131:40438;6247:38006;6247:34009" style={{ containerType: "size" }}>
              <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                <div className="bg-white relative rounded-[48px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)] size-full" data-name="底色" />
              </div>
            </div>
            <div className="absolute flex inset-[0_0_0_82.09%] items-center justify-center" data-node-id="I131:40438;6247:38006;6247:34010" style={{ containerType: "size" }}>
              <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                <div className="border-[#a6ccfe] border-[1.6px] border-solid relative rounded-[32px] size-full" data-name="描边" />
              </div>
            </div>
            <Icon28 className="absolute inset-[26.67%_4.78%_26.67%_86.87%]" />
          </div>
          <div className="absolute bg-white inset-[0_22.69%_0_0] rounded-[32px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)]" data-node-id="I131:40438;6247:38006;6247:34012" data-name="底色" />
          <a className="absolute block border-[#a6ccfe] border-[1.6px] border-solid cursor-pointer inset-[0_22.69%_0_0] rounded-[32px]" data-node-id="I131:40438;6247:38006;6247:34013" data-name="描边" />
          <div className="absolute content-stretch flex gap-[12px] inset-[20%_29.55%_20%_3.58%] items-center" data-node-id="I131:40438;6247:38006;6247:34014">
            <div className="flex items-center justify-center relative shrink-0" data-node-id="I131:40438;6247:38006;6247:34015">
              <div className="-scale-y-100 flex-none rotate-180">
                <div className="overflow-clip relative rounded-[49.5px] size-[36px]" data-name="icon_36px添加">
                  <div className="absolute flex items-center justify-center left-0 size-[36px] top-0" data-node-id="I131:40438;6247:38006;6247:34016">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="bg-black relative rounded-[18px] size-[36px]" />
                    </div>
                  </div>
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[28px] top-1/2" data-node-id="I131:40438;6247:38006;6247:34017">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="relative size-[28px]" data-name="icon_28">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[16px] whitespace-nowrap" data-node-id="I131:40438;6247:38006;6247:34018">
              <p className="leading-[1.5]">想聊什么都可以和我说～</p>
            </div>
          </div>
        </div>
      </div>
      <Ai className="-translate-x-1/2 absolute h-[119px] left-1/2 overflow-clip top-0 w-[375px]" />
    </div>
  );
}
