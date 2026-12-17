const assetPathPrefix = "https://www.figma.com/api/mcp/asset/f3afef33-2bf9-4f7d-bd91-08403b0dfaf8";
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
const imgIcon28 = `${assetPathPrefix}/ade97.svg`;
const imgGroup2053140584 = `${assetPathPrefix}/ccf9a.svg`;
const img = `${assetPathPrefix}/e9465.svg`;
const imgIcon16Px = `${assetPathPrefix}/b805e.svg`;
const imgAi = `${assetPathPrefix}/6200f.svg`;
const imgImage6346920 = `${assetPathPrefix}/24d70.png`;
const imgImage6346921 = `${assetPathPrefix}/21700.png`;
const imgAi1 = `${assetPathPrefix}/f696c.png`;
const imgImage37 = `${assetPathPrefix}/199fa.png`;
const imgImage38 = `${assetPathPrefix}/39dfa.png`;
const imgBorderStroke1 = `${assetPathPrefix}/ba828.svg`;
const imgCap1 = `${assetPathPrefix}/6d167.svg`;
const imgCapacity1 = `${assetPathPrefix}/f24bd.svg`;
const imgWifi1 = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection1 = `${assetPathPrefix}/5849d.svg`;
const imgTime1 = `${assetPathPrefix}/23058.svg`;
const imgIcon20Px = `${assetPathPrefix}/1e991.svg`;
const imgGroup2053140614 = `${assetPathPrefix}/c210c.svg`;
const imgMaskGroup = `${assetPathPrefix}/d5116.svg`;
const imgStar15 = `${assetPathPrefix}/08804.svg`;
const imgStar16 = `${assetPathPrefix}/019b5.svg`;
const imgMaskGroup1 = `${assetPathPrefix}/e36ac.svg`;
const imgEllipse251405 = `${assetPathPrefix}/a191b.svg`;
const imgEllipse251397 = `${assetPathPrefix}/5c1d0.svg`;
const imgEllipse251430 = `${assetPathPrefix}/efda9.svg`;
const imgImage6346919 = `${assetPathPrefix}/0f663.svg`;
const imgGroup2053140532 = `${assetPathPrefix}/bd6d1.svg`;
const imgRectangle346242063 = `${assetPathPrefix}/98f6c.svg`;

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

type InputProps = {
  className?: string;
  property1?: "键盘-默认";
  propValue?: "light";
};

function Input({ className, property1 = "键盘-默认", propValue = "light" }: InputProps) {
  return (
    <div className={className || "h-[60px] relative w-[335px]"} data-node-id="117:35378">
      <div className="absolute contents inset-[0_0_0_82.09%]" data-node-id="117:35379">
        <div className="absolute flex inset-[0_0_0_82.09%] items-center justify-center" data-node-id="117:35380" style={{ containerType: "size" }}>
          <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
            <div className="bg-white relative rounded-[48px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)] size-full" data-name="底色" />
          </div>
        </div>
        <div className="absolute flex inset-[0_0_0_82.09%] items-center justify-center" data-node-id="117:35381" style={{ containerType: "size" }}>
          <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
            <div className="border-[#a6ccfe] border-[1.6px] border-solid relative rounded-[32px] size-full" data-name="描边" />
          </div>
        </div>
        <Icon28 className="absolute inset-[26.67%_4.78%_26.67%_86.87%]" />
      </div>
      <div className="absolute bg-white inset-[0_22.69%_0_0] rounded-[32px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)]" data-node-id="117:35383" data-name="底色" />
      <div className="absolute border-[#a6ccfe] border-[1.6px] border-solid inset-[0_22.69%_0_0] rounded-[32px]" data-node-id="117:35384" data-name="描边" />
      <div className="absolute content-stretch flex gap-[12px] inset-[20%_29.55%_20%_3.58%] items-center" data-node-id="117:35385">
        <div className="flex items-center justify-center relative shrink-0" data-node-id="117:35386">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="overflow-clip relative rounded-[49.5px] size-[36px]" data-name="icon_36px添加">
              <div className="absolute flex items-center justify-center left-0 size-[36px] top-0" data-node-id="117:35387">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="bg-black relative rounded-[18px] size-[36px]" />
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[28px] top-1/2" data-node-id="117:35388">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="relative size-[28px]" data-name="icon_28">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[16px] whitespace-nowrap" data-node-id="117:35389">
          <p className="leading-[1.5]">想聊什么都可以和我说～</p>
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

type AiProps = {
  className?: string;
  property1?: "键盘";
  propValue?: "浅色";
};

function Ai({ className, property1 = "键盘", propValue = "浅色" }: AiProps) {
  return (
    <div className={className || "h-[128px] overflow-clip relative w-[375px]"} data-node-id="117:35448">
      <div className="absolute h-[128px] left-[0.48px] top-[-0.22px] w-[375px]" data-node-id="117:35449">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140584} />
      </div>
      <div className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 w-[375px]" data-node-id="117:35456" data-name="底部光影">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
      </div>
      <Component1 className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" />
      <Input className="absolute h-[60px] left-[20px] top-[24px] w-[335px]" />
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

export default function Component20() {
  return (
    <div className="bg-gradient-to-b from-white relative size-full to-[#f6f6f6] via-[#fdfbf8] via-[34.565%]" data-node-id="131:41756" data-name="20">
      <div className="absolute bg-gradient-to-b from-[#f3f8fc] h-[588px] left-[85px] to-[#f7f7f7] top-[224px] w-[290px]" data-node-id="131:41757" />
      <div className="absolute h-[88px] left-0 top-0 w-[375px]" data-node-id="131:41758" data-name="顶部">
        <div className="absolute inset-[0_0_49.43%_0]" data-node-id="I131:41758;79:399" data-name="➤Status Bar">
          <div className="absolute contents right-[24px] top-[17px]" data-node-id="I131:41758;79:400" data-name="Battery">
            <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I131:41758;79:401" data-name="Border (Stroke)">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke1} />
            </div>
            <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I131:41758;79:402" data-name="Cap">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap1} />
            </div>
            <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I131:41758;79:403" data-name="Capacity">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity1} />
            </div>
          </div>
          <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I131:41758;79:404" data-name="Wifi">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi1} />
          </div>
          <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I131:41758;79:405" data-name="Cellular Connection">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection1} />
          </div>
          <div className="absolute bottom-1/4 left-[3.2%] overflow-clip right-[82.4%] top-[31.82%]" data-node-id="I131:41758;79:406" data-name="Time Style">
            <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I131:41758;79:407" data-name="Time">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="131:41759" data-name="Home Indicator - On Light">
        <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I131:41759;91:442" data-name="Rectangle" />
      </div>
      <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="131:41760" data-name="Home Indicator - On Light">
        <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I131:41760;91:442" data-name="Rectangle" />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[85px] top-[228px] w-[290px]" data-node-id="131:41761">
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="131:41762">
          <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="131:41763">
            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[20px] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:41764">
              今天
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['PingFang_SC:Regular'] items-center not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="131:41765">
            <div className="content-stretch flex items-center justify-between px-[16px] py-[12px] relative shrink-0 w-full" data-node-id="131:41766">
              <p className="leading-[normal] overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis w-[201px]" data-node-id="131:41767">
                宝宝脚尖走路正常吗？
              </p>
              <p className="leading-[20px] relative shrink-0 text-[#999] text-[12px] text-right" data-node-id="131:41768">
                09:50
              </p>
            </div>
            <div className="content-stretch flex items-center justify-between px-[16px] py-[12px] relative shrink-0 w-[290px]" data-node-id="131:41769">
              <p className="leading-[normal] overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis w-[201px]" data-node-id="131:41770">
                睡觉出汗多是缺钙吗？
              </p>
              <p className="leading-[20px] relative shrink-0 text-[#999] text-[12px] text-right" data-node-id="131:41771">
                09:41
              </p>
            </div>
            <div className="content-stretch flex items-center justify-between px-[16px] py-[12px] relative shrink-0 w-[290px]" data-node-id="131:41772">
              <p className="leading-[normal] overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis" data-node-id="131:41773">
                3月龄宝宝夜醒次数多少是正常的
              </p>
              <p className="leading-[20px] relative shrink-0 text-[#999] text-[12px] text-right" data-node-id="131:41774">
                09:22
              </p>
            </div>
            <div className="content-stretch flex items-center justify-between px-[16px] py-[12px] relative shrink-0 w-[290px]" data-node-id="131:41775">
              <p className="leading-[normal] overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis w-[201px]" data-node-id="131:41776">
                看看能帮助做什么？
              </p>
              <p className="leading-[20px] relative shrink-0 text-[#999] text-[12px] text-right" data-node-id="131:41777">
                09:20
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="131:41778">
          <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="131:41779">
            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[20px] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:41780">
              昨天
            </p>
          </div>
          <div className="[word-break:break-word] bg-white content-stretch flex font-['PingFang_SC:Regular'] items-center justify-between not-italic px-[16px] py-[12px] relative shrink-0 w-[290px] whitespace-nowrap" data-node-id="131:41781">
            <p className="leading-[normal] overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis w-[201px]" data-node-id="131:41782">
              AI玩具猫怎么连接？
            </p>
            <p className="leading-[20px] relative shrink-0 text-[#999] text-[12px] text-right" data-node-id="131:41783">
              17:45
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="131:41784">
          <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="131:41785">
            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[20px] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:41786">
              最近7天
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['PingFang_SC:Regular'] items-center justify-between not-italic px-[16px] py-[12px] relative shrink-0 w-[290px] whitespace-nowrap" data-node-id="131:41787">
            <p className="leading-[normal] overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis w-[201px]" data-node-id="131:41788">
              我想知道宝宝什么时候可以自己…
            </p>
            <p className="leading-[20px] relative shrink-0 text-[#999] text-[12px] text-right" data-node-id="131:41789">
              星期六
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="131:41790">
          <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="131:41791">
            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[20px] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:41792">
              最近30天
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="131:41793">
            <div className="[word-break:break-word] content-stretch flex font-['PingFang_SC:Regular'] items-center justify-between not-italic px-[16px] py-[12px] relative shrink-0 w-[290px] whitespace-nowrap" data-node-id="131:41794">
              <p className="leading-[normal] overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis w-[201px]" data-node-id="131:41795">
                小月龄宝宝什么时候能养成好…
              </p>
              <p className="leading-[20px] relative shrink-0 text-[#999] text-[12px] text-right" data-node-id="131:41796">
                8月1日
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="131:41797">
          <div className="content-stretch flex items-center pl-[16px] relative shrink-0" data-node-id="131:41798">
            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[20px] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:41799">
              最近3个月
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="131:41800">
            <div className="[word-break:break-word] content-stretch flex font-['PingFang_SC:Regular'] items-center justify-between not-italic px-[16px] py-[12px] relative shrink-0 w-[290px] whitespace-nowrap" data-node-id="131:41801">
              <p className="leading-[normal] overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis w-[201px]" data-node-id="131:41802">
                AI玩具狗怎么连接？
              </p>
              <p className="leading-[20px] relative shrink-0 text-[#999] text-[12px] text-right" data-node-id="131:41803">
                6月29日
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-white content-stretch drop-shadow-[0px_10px_15px_rgba(0,0,0,0.05)] flex flex-col gap-[4px] items-start left-[239px] py-[8px] rounded-[24px] top-[528px]" data-node-id="131:41810" data-name="筛选器">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="131:41811" data-name="筛选器1">
          <div className="relative shrink-0 size-[16px]" data-node-id="131:41812" data-name="icon_20px/通用功能">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Px} />
          </div>
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] w-[64px]" data-node-id="131:41813">
            修改标题
          </p>
        </div>
        <a className="content-stretch cursor-pointer flex gap-[8px] items-center px-[16px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="131:41814" data-name="筛选器1">
          <div className="relative shrink-0 size-[16px]" data-node-id="131:41815" data-name="icon_20px/通用功能">
            <div className="absolute h-[12.533px] left-[1.33px] top-[1.6px] w-[13.333px]" data-node-id="I131:41815;5517:53047">
              <div className="absolute inset-[-4.79%_0]">
                <img alt="" className="block max-w-none size-full" src={imgGroup2053140614} />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#e10042] text-[14px] text-left w-[64px]" data-node-id="131:41816">
            删除
          </p>
        </a>
      </div>
      <div className="absolute h-[224px] left-[85px] overflow-clip top-0 w-[290px]" data-node-id="131:41817" data-name="顶部">
        <div className="absolute h-[224px] left-[-85px] top-0 w-[375px]" data-node-id="131:41818" data-name="Mask group">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMaskGroup} />
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%+94.52px)] size-[123.038px] top-[calc(50%+5.52px)]" data-node-id="131:41824">
          <div className="flex-none rotate-[15.26deg]">
            <div className="relative size-[100.194px]">
              <div className="absolute inset-[4.72%]">
                <img alt="" className="block max-w-none size-full" src={imgStar15} />
              </div>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%+71.7px)] size-[33.401px] top-[calc(50%-30.3px)]" data-node-id="131:41825">
          <div className="flex-none rotate-[-20.15deg]">
            <div className="relative size-[26.027px]">
              <div className="absolute inset-[7.26%]">
                <img alt="" className="block max-w-none size-full" src={imgStar16} />
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[6px] items-start leading-[normal] left-[16px] not-italic text-[26px] top-[65px]" data-node-id="131:41826">
          <p className="font-['FZLanTingHei-DB-GBK:Regular'] relative shrink-0 text-[#111] w-full" data-node-id="131:41827">
            白贝壳
          </p>
          <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full whitespace-nowrap" data-node-id="131:41828">
            <p className="font-['FZLanTingHei-DB-GBK:Regular'] relative shrink-0 text-[#111]" data-node-id="131:41829">
              你的
            </p>
            <p className="font-['FZLanTingHei-B-GBK:Regular'] relative shrink-0 text-[#e10042]" data-node-id="131:41830">
              AI照护伙伴
            </p>
          </div>
        </div>
        <div className="absolute contents left-0 top-[125px]" data-node-id="131:41831" data-name="背景底色">
          <div className="absolute h-[99px] left-0 top-[125px] w-[290px]" data-node-id="131:41832" data-name="Mask group">
            <div className="absolute inset-[0_-0.26%]">
              <img alt="" className="block max-w-none size-full" src={imgMaskGroup1} />
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex items-center justify-between p-[16px] right-0 top-[158px] w-[290px]" data-node-id="131:41838">
          <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="131:41839">
            对话记录
          </p>
          <div className="bg-[#2f2f2f] content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[24px] shrink-0" data-node-id="131:41840">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[12px] text-center whitespace-nowrap" data-node-id="131:41841">
              新会话
            </p>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[#f7f7f7] h-[812px] left-[calc(50%-290px)] overflow-clip top-0 w-[375px]" data-node-id="131:41842" data-name="1AI频道-首次进入">
        <Ai1 className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
        <div className="absolute h-[664px] left-0 top-0 w-[375px]" data-node-id="131:41844" data-name="IP+云">
          <div className="absolute contents left-[-89.96px] top-[204px]" data-node-id="131:41845" data-name="云层">
            <div className="absolute flex h-[51.482px] items-center justify-center left-[307.69px] top-[379.2px] w-[61.701px]" data-node-id="131:41846">
              <div className="flex-none rotate-[35.7deg]">
                <div className="h-[18.197px] relative w-[62.902px]">
                  <div className="absolute inset-[-52.21%_-15.1%]">
                    <img alt="" className="block max-w-none size-full" src={imgEllipse251405} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute h-[282px] left-[68.88px] top-[204px] w-[428px]" data-node-id="131:41847">
              <div className="absolute inset-[-88.65%_-58.41%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse251397} />
              </div>
            </div>
            <div className="absolute h-[242px] left-[68.88px] top-[244px] w-[428px]" data-node-id="131:41848">
              <div className="absolute inset-[-82.64%_-46.73%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse251430} />
              </div>
            </div>
            <div className="absolute h-[263.984px] left-[-81.4px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-9.117px_56.232px] mask-size-[529.098px_331.177px] top-[250.48px] w-[493.971px]" data-node-id="131:41850" style={{ maskImage: `url("${imgImage6346919}")` }} data-name="image 6346919">
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
                <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
                <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
              </div>
            </div>
            <div className="absolute h-[263.984px] left-[-81.4px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-9.117px_56.232px] mask-size-[529.098px_331.177px] top-[250.48px] w-[493.971px]" data-node-id="131:41851" style={{ maskImage: `url("${imgImage6346919}")` }} data-name="image 6346920">
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
                <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
                <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346921} />
              </div>
            </div>
            <div className="absolute h-[169.945px] left-[-81.37px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-9.152px_-72.482px] mask-size-[529.098px_331.177px] top-[379.2px] w-[450.762px]" data-node-id="131:41852" style={{ maskImage: `url("${imgImage6346919}")` }}>
              <div className="absolute inset-[-13.36%_-5.04%]">
                <img alt="" className="block max-w-none size-full" src={imgGroup2053140532} />
              </div>
            </div>
            <div className="-translate-x-1/2 absolute h-[409px] left-[calc(50%-2px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-45.02px_-123.965px] mask-size-[529.098px_331.177px] top-[430.68px] w-[462px]" data-node-id="131:41856" style={{ maskImage: `url("${imgImage6346919}")` }}>
              <div className="absolute inset-[-10.95%_-9.7%]">
                <img alt="" className="block max-w-none size-full" src={imgRectangle346242063} />
              </div>
            </div>
          </div>
          <div className="absolute h-[226px] left-[147px] top-[224px] w-[234px]" data-node-id="131:41857" data-name="IP">
            <div className="absolute h-[221px] left-0 top-0 w-[228px]" data-node-id="131:41858" data-name="AI背景 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAi1} />
            </div>
          </div>
        </div>
        <div className="absolute h-[144px] left-[24px] top-[164px] w-[192px]" data-node-id="131:41859" data-name="欢迎语">
          <div className="absolute h-[84px] left-[-4.85px] top-[4px] w-[179.963px]" data-node-id="131:41860" data-name="问候">
            <div className="absolute contents left-[0.1px] top-[2px]" data-node-id="131:41861" data-name="阿贝贝">
              <div className="absolute contents left-[0.1px] top-[42.34px]" data-node-id="131:41862" data-name="Mask group">
                <div className="absolute h-[40.92px] left-[0.1px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[178px_40.92px] top-[42.34px] w-[178px]" data-node-id="131:41864" style={{ maskImage: `url("${imgImage37}")` }} data-name="image 37">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[287.07%] left-[-11.6%] max-w-none top-[-96.04%] w-[122.42%]" src={imgImage38} />
                  </div>
                </div>
                <div className="absolute bg-[#111] h-[36.496px] left-[74.2px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-74.098px_-5.529px] mask-size-[178px_40.92px] top-[47.87px] w-[98.428px]" data-node-id="131:41865" style={{ maskImage: `url("${imgImage37}")` }} />
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['FZLanTingHei-B-GBK:Regular'] leading-[36px] left-[34.85px] not-italic text-[28px] text-black text-center top-[2px] whitespace-nowrap" data-node-id="131:41866">
                Hi~
              </p>
            </div>
            <div className="absolute bg-[#f3f7fc] h-[4.565px] left-[62.85px] top-[53px] w-[1.749px]" data-node-id="131:41869" />
          </div>
          <p className="[word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[23px] left-[3.15px] not-italic text-[#7483a4] text-[14px] top-[95.75px] whitespace-nowrap" data-node-id="131:41870">
            陪你守护宝宝每一天～
          </p>
        </div>
        <div className="absolute border border-solid border-white content-stretch flex gap-[10px] items-center left-[20px] pl-[16px] pr-[20px] py-[12px] rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] top-[564px]" data-node-id="131:41871" style={{ backgroundImage: "linear-gradient(133.11041651943032deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:41873">
            请帮我打开开启舒睡模式
          </p>
        </div>
        <div className="absolute content-stretch flex gap-[8px] items-center left-[20px] top-[618px]" data-node-id="131:41874">
          <div className="border border-solid border-white content-stretch flex gap-[10px] items-center pl-[16px] pr-[20px] py-[12px] relative rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0" data-node-id="131:41875" style={{ backgroundImage: "linear-gradient(126.12964425543413deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
            <Icon16Px className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:41877">
              看看宝宝在干嘛?
            </p>
          </div>
          <div className="border border-solid border-white content-stretch flex gap-[10px] items-center pl-[16px] pr-[20px] py-[12px] relative rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0" data-node-id="131:41878" style={{ backgroundImage: "linear-gradient(121.37355146139427deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
            <Icon16Px className="relative shrink-0 size-[16px]" />
            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:41880">
              摸一摸松果?
            </p>
          </div>
        </div>
        <div className="absolute border border-solid border-white content-stretch flex gap-[8px] items-center left-[20px] pl-[16px] pr-[20px] py-[12px] rounded-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] top-[510px]" data-node-id="131:41881" style={{ backgroundImage: "linear-gradient(134.01466550818253deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[14px] text-center whitespace-nowrap" data-node-id="131:41883">
            3月龄宝宝需要注意什么？
          </p>
        </div>
        <Ai className="-translate-x-1/2 absolute bottom-0 h-[128px] left-1/2 overflow-clip w-[375px]" />
        <div className="-translate-x-1/2 absolute h-[119px] left-1/2 overflow-clip top-0 w-[375px]" data-node-id="131:41885" data-name="AI频道顶部">
          <div className="absolute content-stretch flex gap-[20px] items-center left-[179px] top-[65px]" data-node-id="I131:41885;5208:93767">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I131:41885;5208:93768">
              <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="I131:41885;5208:93769" data-name="btn">
                <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="I131:41885;5208:93770" data-name="background" />
                <Icon24Px className="absolute left-[19px] size-[24px] top-[11px]" />
              </div>
              <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="I131:41885;5208:93772" data-name="btn">
                <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="I131:41885;5208:93773" data-name="background" />
                <Icon24Px className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" property1="ai-新建对话" />
              </div>
            </div>
            <Icon24Px className="relative shrink-0 size-[24px]" property1="关闭" />
          </div>
        </div>
        <div className="absolute bg-[rgba(0,0,0,0.6)] h-[812px] left-0 top-0 w-[375px]" data-node-id="131:41886" />
      </div>
      <Component className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" />
    </div>
  );
}
