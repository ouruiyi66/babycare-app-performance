const assetPathPrefix = "https://www.figma.com/api/mcp/asset/aea7669a-d967-457e-85de-f8efd6051db8";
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
const imgEllipse251221 = `${assetPathPrefix}/38c30.svg`;
const imgEllipse251222 = `${assetPathPrefix}/81219.svg`;
const imgVector4375 = `${assetPathPrefix}/0ab6f.svg`;
const imgIcon28 = `${assetPathPrefix}/ade97.svg`;
const imgGroup2053140584 = `${assetPathPrefix}/ccf9a.svg`;
const img = `${assetPathPrefix}/e9465.svg`;
const imgProperty2 = `${assetPathPrefix}/e631c.svg`;
const imgGroup2053140483 = `${assetPathPrefix}/c1ff9.svg`;
const imgIcon16Px = `${assetPathPrefix}/ba607.svg`;
const imgVector48 = `${assetPathPrefix}/e13f5.svg`;
const imgVector45 = `${assetPathPrefix}/498c5.svg`;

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

type Icon28Props = {
  className?: string;
  property1?: "键盘";
};

function Icon28({ className, property1 = "键盘" }: Icon28Props) {
  return (
    <div className={className || "relative size-[28px]"} data-node-id="1:3124">
      <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-[4.62px] top-[8px]" data-node-id="1:3127">
        <div className="content-stretch flex flex-col gap-[2.5px] items-start relative shrink-0" data-node-id="1:3128">
          <div className="content-stretch flex gap-[2.25px] items-center relative shrink-0 w-full" data-node-id="1:3129">
            <div className="relative shrink-0 size-[3px]" data-node-id="1:3130">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251221} />
            </div>
            <div className="relative shrink-0 size-[3px]" data-node-id="1:3131">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251222} />
            </div>
            <div className="relative shrink-0 size-[3px]" data-node-id="1:3132">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251222} />
            </div>
            <div className="relative shrink-0 size-[3px]" data-node-id="1:3133">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251222} />
            </div>
          </div>
          <div className="content-stretch flex gap-[2.25px] items-center relative shrink-0 w-full" data-node-id="1:3134">
            <div className="relative shrink-0 size-[3px]" data-node-id="1:3135">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251222} />
            </div>
            <div className="relative shrink-0 size-[3px]" data-node-id="1:3136">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251222} />
            </div>
            <div className="relative shrink-0 size-[3px]" data-node-id="1:3137">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251222} />
            </div>
            <div className="relative shrink-0 size-[3px]" data-node-id="1:3138">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251222} />
            </div>
          </div>
        </div>
        <div className="h-0 relative shrink-0 w-[9.882px]" data-node-id="1:3139">
          <div className="absolute inset-[-1px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector4375} />
          </div>
        </div>
      </div>
    </div>
  );
}

type InputProps = {
  className?: string;
  property1?: "语音";
  propValue?: "light";
};

function Input({ className, property1 = "语音", propValue = "light" }: InputProps) {
  return (
    <div className={className || "h-[60px] relative w-[335px]"} data-node-id="1:3171">
      <div className="absolute contents inset-[0_0_0_82.09%]" data-node-id="1:3172">
        <div className="absolute flex inset-[0_0_0_82.09%] items-center justify-center" data-node-id="1:3173" style={{ containerType: "size" }}>
          <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
            <div className="bg-white relative rounded-[48px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)] size-full" data-name="底色" />
          </div>
        </div>
        <div className="absolute flex inset-[0_0_0_82.09%] items-center justify-center" data-node-id="1:3174" style={{ containerType: "size" }}>
          <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
            <div className="border-[#a6ccfe] border-[1.6px] border-solid relative rounded-[32px] size-full" data-name="描边" />
          </div>
        </div>
        <Icon28 className="absolute inset-[26.67%_4.78%_26.67%_86.87%]" />
      </div>
      <div className="absolute bg-white inset-[0_22.69%_0_0] rounded-[32px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)]" data-node-id="1:3176" data-name="底色" />
      <div className="absolute border-[#a6ccfe] border-[1.6px] border-solid inset-[0_22.69%_0_0] rounded-[32px]" data-node-id="1:3177" data-name="描边" />
      <div className="absolute content-stretch flex gap-[12px] inset-[20%_40.6%_20%_3.58%] items-center" data-node-id="1:3178">
        <div className="flex items-center justify-center relative shrink-0" data-node-id="1:3179">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="overflow-clip relative rounded-[49.5px] size-[36px]" data-name="icon_36px添加">
              <div className="absolute flex items-center justify-center left-0 size-[36px] top-0" data-node-id="1:3180">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="bg-black relative rounded-[18px] size-[36px]" />
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[28px] top-1/2" data-node-id="1:3181">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="relative size-[28px]" data-name="icon_28">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[16px] text-center w-[139px]" data-node-id="1:3182">
          <p className="leading-[1.5]">按住说话</p>
        </div>
      </div>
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

type Ai2Props = {
  className?: string;
  property1?: "语音-默认";
  propValue?: "浅色";
};

function Ai2({ className, property1 = "语音-默认", propValue = "浅色" }: Ai2Props) {
  return (
    <div className={className || "h-[128px] overflow-clip relative w-[375px]"} data-node-id="1:3278">
      <div className="absolute h-[128px] left-[0.48px] top-[-0.22px] w-[375px]" data-node-id="1:3279">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140584} />
      </div>
      <div className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 w-[375px]" data-node-id="1:3286" data-name="底部光影">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
      </div>
      <Component1 className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" />
      <Input className="absolute h-[60px] left-[20px] top-[24px] w-[335px]" />
    </div>
  );
}

type Icon20PxProps = {
  className?: string;
  property1?: "赞" | "踩";
};

function Icon20Px({ className, property1 = "赞" }: Icon20PxProps) {
  const is = property1 === "踩";
  return (
    <div className={className || `relative size-[20px] ${is ? "overflow-clip" : ""}`} id={is ? "node-117_35120" : "node-117_35114"}>
      {property1 === "赞" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty2} />}
      {is && (
        <div className="absolute flex inset-[15%_13.73%_10%_13.46%] items-center justify-center" data-node-id="117:35121" style={{ containerType: "size" }}>
          <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
            <div className="relative size-full">
              <div className="absolute inset-[-3.34%_-5.15%_-5%_-5.15%]">
                <img alt="" className="block max-w-none size-full" src={imgGroup2053140483} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Component05() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="131:41292" data-name="05">
      <Ai className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[1.5] left-[187.5px] not-italic text-[#999] text-[12px] text-center top-[62px] w-[343px]" data-node-id="131:41294">
        9:41
      </p>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-end left-[16px] top-[96px] w-[343px]" data-node-id="131:41295">
        <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex items-start p-[16px] relative rounded-bl-[24px] rounded-br-[24px] rounded-tl-[24px] rounded-tr-[4px] shrink-0" data-node-id="131:41296">
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#506083] text-[16px] whitespace-nowrap" data-node-id="131:41297">
            看看能帮助做什么？
          </p>
        </div>
        <div className="border border-solid border-white content-stretch flex flex-col gap-[20px] items-center p-[16px] relative rounded-bl-[24px] rounded-br-[24px] rounded-tl-[4px] rounded-tr-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0 w-full" data-node-id="131:41298" style={{ backgroundImage: "linear-gradient(99.07882477931551deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <div className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0" data-node-id="131:41299">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="131:41300">
              <div className="relative shrink-0 size-[16px]" data-node-id="131:41301" data-name="icon_16px/进度大">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px} />
              </div>
              <div className="content-stretch flex items-center justify-center pb-px relative shrink-0" data-node-id="131:41302">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="131:41303">
                  已完成思考
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="131:41304" data-name="icon_16px/arrow&复制icon">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.29px)] top-1/2 w-[11px]" data-node-id="I131:41304;625:27636">
                  <div className="-rotate-90 -scale-y-100 flex-none">
                    <div className="h-[11px] relative w-[5px]">
                      <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                        <img alt="" className="block max-w-none size-full" src={imgVector48} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col font-['PingFang_SC:Regular'] gap-[16px] items-start leading-[1.5] not-italic relative shrink-0 text-[16px]" data-node-id="131:41305">
              <p className="relative shrink-0 text-[#111] text-justify w-[311px]" data-node-id="131:41306">
                我可以从设备使用、育儿咨询和产品服务支持三个方面协助你～
              </p>
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="131:41307">
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="131:41308">
                  <p className="relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="131:41309">
                    1、控制设备与开启场景
                  </p>
                  <p className="relative shrink-0 text-[#666] text-justify w-[311px]" data-node-id="131:41310">
                    你可以直接告诉我想操作的设备和目标，例如调整看护器音量，或开启安心入睡场景。我会根据已绑定设备的状态和支持能力执行
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="131:41311">
                  <p className="relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="131:41312">
                    2、回答育儿问题
                  </p>
                  <p className="relative shrink-0 text-[#666] text-justify w-[311px]" data-node-id="131:41313">
                    你可以随时询问宝宝睡眠、喂养和日常护理等问题。我可以结合宝宝档案和可用记录进行分析，并给到个性化建议
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="131:41314">
            <div className="h-0 relative shrink-0 w-[311.003px]" data-node-id="131:41315">
              <div className="absolute inset-[-0.25px_0]">
                <img alt="" className="block max-w-none size-full" src={imgVector45} />
              </div>
            </div>
            <div className="content-stretch flex gap-[20px] items-center justify-end relative shrink-0 w-full" data-node-id="131:41316">
              <Icon20Px className="relative shrink-0 size-[20px]" />
              <Icon20Px className="overflow-clip relative shrink-0 size-[20px]" property1="踩" />
            </div>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex items-start p-[16px] relative rounded-bl-[24px] rounded-br-[24px] rounded-tl-[24px] rounded-tr-[4px] shrink-0" data-node-id="131:41319">
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[311px] not-italic relative shrink-0 text-[#506083] text-[16px] text-right whitespace-nowrap" data-node-id="131:41320">
            3月龄宝宝夜醒次数多少是正常的？
          </p>
        </div>
      </div>
      <Ai2 className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 overflow-clip w-[375px]" />
      <Ai1 className="-translate-x-1/2 absolute h-[119px] left-1/2 overflow-clip top-0 w-[375px]" />
    </div>
  );
}
