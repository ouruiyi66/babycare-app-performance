const assetPathPrefix = "https://www.figma.com/api/mcp/asset/5e9d9e26-1ca3-4585-9958-57bdb4a17f1d";
const imgNameHomeStatusDefault = `${assetPathPrefix}/608f1.svg`;
const imgGroup2053140050 = `${assetPathPrefix}/0ad66.svg`;
const imgProperty1 = `${assetPathPrefix}/8107b.svg`;
const imgProperty2 = `${assetPathPrefix}/28899.svg`;
const imgProperty1qA = `${assetPathPrefix}/9d423.svg`;
const imgGroup2053140596 = `${assetPathPrefix}/2248d.svg`;
const imgRectangle34627321 = `${assetPathPrefix}/16a8a.svg`;
const imgPlus = `${assetPathPrefix}/eb0df.svg`;
const imgBorderStroke = `${assetPathPrefix}/f37de.svg`;
const imgCap = `${assetPathPrefix}/698e2.svg`;
const imgCapacity = `${assetPathPrefix}/b47f6.svg`;
const imgWifi = `${assetPathPrefix}/652c8.svg`;
const imgCellularConnection = `${assetPathPrefix}/227bd.svg`;
const imgTime = `${assetPathPrefix}/85b5f.svg`;
const imgRectangle983 = `${assetPathPrefix}/38f21.svg`;
const imgMaskGroup = `${assetPathPrefix}/911cc.svg`;
const imgVector1 = `${assetPathPrefix}/32e3d.png`;
const imgImage6346690 = `${assetPathPrefix}/6cc6e.png`;
const imgVector699 = `${assetPathPrefix}/37d74.png`;
const imgVector = `${assetPathPrefix}/0db06.svg`;
const imgEllipse251272 = `${assetPathPrefix}/130cb.svg`;
const img = `${assetPathPrefix}/782f5.svg`;
const img1 = `${assetPathPrefix}/fe3e2.svg`;
const imgRectangle346242093 = `${assetPathPrefix}/95b7a.svg`;
const imgRectangle346242094 = `${assetPathPrefix}/0a98e.svg`;
const imgRectangle346242097 = `${assetPathPrefix}/7ff9b.svg`;
const imgRectangle346242098 = `${assetPathPrefix}/f1230.svg`;
const imgRectangle346242099 = `${assetPathPrefix}/adbe2.svg`;
const imgMask = `${assetPathPrefix}/7aaff.svg`;
const imgImage6346689 = `${assetPathPrefix}/841a5.svg`;
const imgVector700 = `${assetPathPrefix}/3ed9a.svg`;
const imgVector698 = `${assetPathPrefix}/9629c.svg`;
const imgUnion = `${assetPathPrefix}/27359.svg`;
const img2 = `${assetPathPrefix}/8b25b.svg`;
const imgIcon24Px = `${assetPathPrefix}/b0c8f.svg`;
const imgChevron = `${assetPathPrefix}/0df10.svg`;
const imgRectangle34627323 = `${assetPathPrefix}/4f449.svg`;
const imgVector1677 = `${assetPathPrefix}/88be5.svg`;
const imgGroup2053140026 = `${assetPathPrefix}/319f6.svg`;
const imgGroup2053140027 = `${assetPathPrefix}/44544.svg`;
const imgIcon24PxTabbar = `${assetPathPrefix}/51dd4.svg`;
const imgGroup2053140051 = `${assetPathPrefix}/7c0b0.svg`;
const imgGroup2053140053 = `${assetPathPrefix}/29c87.svg`;

type ComponentProps = {
  className?: string;
  property1?: "无btn";
  propValue?: "light";
  satus?: "defalt";
};

function Component({ className, property1 = "无btn", propValue = "light", satus = "defalt" }: ComponentProps) {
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

type Icon24PxTabbarProps = {
  className?: string;
  name?: "场景" | "home";
  status?: "default";
};

function Icon24PxTabbar({ className, name = "home", status = "default" }: Icon24PxTabbarProps) {
  const is = name === "场景";
  return (
    <div className={className || `relative size-[24px] ${is ? "overflow-clip" : ""}`} id={is ? "node-1_1738" : "node-1_1731"}>
      {name === "home" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNameHomeStatusDefault} />}
      {is && (
        <div className="absolute h-[18.972px] left-[3.04px] top-[2.65px] w-[17.177px]" data-node-id="1:1739">
          <div className="absolute inset-[0_-4.37%_-3.95%_-0.21%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup2053140050} />
          </div>
        </div>
      )}
    </div>
  );
}

type Icon24PxProps = {
  className?: string;
  property1?: "母婴好物" | "通知" | "帮助Q&A" | "意见反馈";
};

function Icon24Px({ className, property1 = "母婴好物" }: Icon24PxProps) {
  const is = property1 === "意见反馈";
  const is1 = property1 === "通知";
  const isqA = property1 === "帮助Q&A";
  return (
    <div className={className || `relative size-[24px] ${is ? "overflow-clip" : ""}`} id={is ? "node-1_245" : isqA ? "node-1_225" : is1 ? "node-1_198" : "node-1_168"}>
      {["母婴好物", "通知", "帮助Q&A"].includes(property1) && <img alt="" className="absolute block inset-0 max-w-none size-full" src={isqA ? imgProperty1qA : is1 ? imgProperty2 : imgProperty1} />}
      {is && (
        <div className="absolute h-[17.25px] left-[3px] top-[3.25px] w-[18px]" data-node-id="1:246">
          <div className="absolute inset-[-4.35%_-4.17%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup2053140596} />
          </div>
        </div>
      )}
    </div>
  );
}

type Component1Props = {
  className?: string;
  property1?: "黑卡plus会员";
};

function Component1({ className, property1 = "黑卡plus会员" }: Component1Props) {
  return (
    <div className={className || "h-[16px] relative w-[57px]"} data-node-id="1:3521">
      <div className="absolute h-[16px] left-[-2px] top-0 w-[61px]" data-node-id="1:3522">
        <div className="absolute inset-[0_4.36%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle34627321} />
        </div>
      </div>
      <div className="absolute contents left-[6.1px] top-[3px]" data-node-id="1:3523">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['FZVariable-LanTingHeiK:Medium'] leading-[normal] left-[15.1px] not-italic text-[#dcb28f] text-[9px] text-center top-[3px] whitespace-nowrap" data-node-id="1:3524">
          黑卡
        </p>
        <div className="absolute h-[8.046px] left-[26.47px] top-[3.84px] w-[24.454px]" data-node-id="1:3525" data-name="plus">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
        </div>
      </div>
    </div>
  );
}

function Component2({ className }: { className?: string }) {
  return (
    <div className={className || "h-[88px] relative w-[375px]"} data-node-id="1:1081" data-name="顶部">
      <div className="absolute inset-[0_0_49.43%_0]" data-node-id="1:1082" data-name="➤Status Bar">
        <div className="absolute contents right-[24px] top-[17px]" data-node-id="1:1083" data-name="Battery">
          <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="1:1084" data-name="Border (Stroke)">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
          </div>
          <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="1:1085" data-name="Cap">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
          </div>
          <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="1:1086" data-name="Capacity">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
          </div>
        </div>
        <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="1:1087" data-name="Wifi">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
        </div>
        <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="1:1088" data-name="Cellular Connection">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
        </div>
        <div className="absolute bottom-1/4 left-[3.2%] overflow-clip right-[82.4%] top-[31.82%]" data-node-id="1:1089" data-name="Time Style">
          <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="1:1090" data-name="Time">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Component3({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] overflow-clip relative w-[375px]"} data-node-id="1:3475" data-name="我的背景">
      <div className="absolute h-[933px] right-0 top-0 w-[376px]" data-node-id="1:3476" style={{ backgroundImage: "linear-gradient(204.2379714470664deg, rgb(236, 218, 205) 0.51055%, rgb(247, 247, 247) 28.467%)" }} />
      <div className="-translate-x-1/2 absolute h-[361px] left-[calc(50%-86.5px)] top-[-30px] w-[242px]" data-node-id="1:3477">
        <div className="absolute inset-[-16.62%_-24.79%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle983} />
        </div>
      </div>
      <div className="absolute h-[322px] left-[-81px] top-0 w-[456px]" data-node-id="1:3516" data-name="Mask group">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMaskGroup} />
      </div>
    </div>
  );
}

export default function Component4() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="169:63076" data-name="1.个人中心-默认状态">
      <Component3 className="absolute h-[812px] left-0 overflow-clip top-0 w-[375px]" />
      <div className="-translate-x-1/2 absolute h-[88px] left-1/2 top-0 w-[375px]" data-node-id="169:63078" data-name="Top标题">
        <Component2 className="absolute h-[88px] left-0 top-0 w-[375px]" />
      </div>
      <div className="absolute content-stretch flex gap-[16px] items-center left-[16px] top-[88px] w-[335px]" data-node-id="169:63080">
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="169:63081">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="169:63082">
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="169:63083" data-name="图片">
              <div className="col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[70px_70px] ml-0 mt-0 relative row-1 size-[70px]" data-node-id="169:63085" style={{ maskImage: `url("${imgVector}")` }} data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" height="70" src={imgVector1} width="70" />
              </div>
              <div className="col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[70px_70px] ml-0 mt-0 relative row-1 size-[70px]" data-node-id="169:63086" style={{ maskImage: `url("${imgVector}")` }}>
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251272} />
              </div>
            </div>
          </div>
          <Component1 className="col-1 h-[16px] ml-[6px] mt-[60px] relative row-1 w-[57px]" />
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[137px]" data-node-id="169:63088">
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[137px]" data-node-id="169:63089">
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="169:63090">
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="169:63091">
                <p className="[word-break:break-word] font-['PingFang_SC:Semibold'] leading-[1.5] max-w-[147px] not-italic relative shrink-0 text-[#111] text-[20px] whitespace-nowrap" data-node-id="169:63092">
                  小壳宝
                </p>
                <div className="relative shrink-0 size-[20px]" data-node-id="169:63096" data-name="编辑">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[191px]" data-node-id="169:63097">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="169:63098">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="169:63099">
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic opacity-60 relative shrink-0 text-[#111] text-[14px] text-center whitespace-nowrap" data-node-id="169:63100">
                    会员积分
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex gap-[2px] items-center leading-[normal] not-italic relative shrink-0 text-center" data-node-id="169:63101">
                  <p className="font-['Babycare_type:Bold'] relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="169:63102">
                    69
                  </p>
                  <p className="font-['Babycare_type:Semibold'] h-[23px] opacity-30 relative shrink-0 text-[#111] text-[11px] w-[5px]" data-node-id="169:63103">{`/ `}</p>
                  <p className="font-['Babycare_type:Semibold'] opacity-30 relative shrink-0 text-[#111] text-[12px] whitespace-nowrap" data-node-id="169:63104">
                    500
                  </p>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="169:63105">
                <div className="bg-[#d7d7d7] col-1 h-[4px] ml-0 mt-[3.5px] relative rounded-[2.5px] row-1 w-[147px]" data-node-id="169:63106" />
                <div className="bg-[#e10042] col-1 h-[4px] ml-0 mt-[3.5px] relative rounded-[2px] row-1 w-[64px]" data-node-id="169:63107" />
                <div className="col-1 ml-[57px] mt-0 relative row-1 size-[10px]" data-node-id="169:63108" data-name="进度点">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[16px] top-[192px] w-[343.004px]" data-node-id="169:63110">
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="169:63111">
          <div className="col-1 h-[88px] ml-0 mt-[69px] relative row-1 w-[343px]" data-node-id="169:63112" data-name="黑金会员">
            <div className="-translate-x-1/2 absolute contents left-1/2 top-0" data-node-id="169:63113" data-name="黑金会员">
              <div className="absolute contents left-0 top-0" data-node-id="169:63114">
                <div className="absolute h-[88px] left-0 top-0 w-[343px]" data-node-id="169:63115">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle346242093} />
                </div>
                <div className="absolute h-[88px] left-0 top-0 w-[343px]" data-node-id="169:63116">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle346242094} />
                </div>
                <div className="absolute contents left-0 top-0" data-node-id="169:63117">
                  <div className="absolute flex h-[166.831px] items-center justify-center left-[-68.46px] top-[-61.87px] w-[153.465px]" data-node-id="169:63120">
                    <div className="flex-none rotate-[-129.52deg] skew-x-[-4.27deg]">
                      <div className="h-[46.564px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[68.464px_61.867px] mask-size-[343px_88px] relative w-[181.424px]" style={{ maskImage: `url("${imgRectangle346242097}")` }}>
                        <div className="absolute inset-[-85.9%_-22.05%]">
                          <img alt="" className="block max-w-none size-full" src={imgRectangle346242098} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute flex h-[176.365px] items-center justify-center left-[211.28px] top-[34.89px] w-[210.719px]" data-node-id="169:63121">
                    <div className="flex-none rotate-[33.28deg] skew-x-[-4.27deg]">
                      <div className="h-[96.886px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-211.279px_-34.895px] mask-size-[343px_88px] relative w-[181.424px]" style={{ maskImage: `url("${imgRectangle346242097}")` }}>
                        <div className="absolute inset-[-20.64%_-11.02%]">
                          <img alt="" className="block max-w-none size-full" src={imgRectangle346242099} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute contents left-[-6px] top-[0.44px]" data-node-id="169:63123" data-name="bg">
                    <div className="absolute h-[108px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-10.755px] mask-size-[343px_88px] top-[10.75px] w-[348.678px]" data-node-id="169:63124" style={{ maskImage: `url("${imgRectangle346242097}")` }} data-name="mask">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMask} />
                    </div>
                    <div className="absolute contents left-[-6px] top-[0.44px]" data-node-id="169:63125">
                      <div className="absolute contents left-[223px] top-[28.87px]" data-node-id="169:63127">
                        <div className="absolute blur-[2px] h-[82px] left-[223px] mask-position-[-223px_-28.873px,_-229px_-28.432px] mask-size-[343px_88px,_361px_120px] top-[28.87px] w-[93px]" data-node-id="169:63128" style={{ maskImage: `url("${imgRectangle346242097}"), url("${imgImage6346689}")` }} data-name="image 6346689">
                          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImage6346690} />
                        </div>
                        <div className="absolute flex inset-[-44.76%_-5.3%_-83.12%_55.35%] items-center justify-center" data-node-id="169:63130" style={{ containerType: "size" }}>
                          <div className="-scale-x-100 flex-none h-[hypot(11.2011cqw,64.8607cqh)] rotate-[24.85deg] skew-x-[-33.25deg] w-[hypot(-88.7989cqw,-35.1393cqh)]">
                            <div className="mask-position-[-189.85px_39.391px,_-195.85px_39.832px,_29.15px_64.264px] mask-size-[343px_88px,_361px_120px,_101px_90px] relative size-full" style={{ maskImage: `url("${imgRectangle346242097}"), url("${imgImage6346689}"), url("${imgVector699}")` }}>
                              <div className="absolute inset-[-15.21%_-11.93%]">
                                <img alt="" className="block max-w-none size-full" src={imgVector700} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute flex inset-[-62.43%_62.24%_-65.46%_-12.19%] items-center justify-center" data-node-id="169:63131" style={{ containerType: "size" }}>
                        <div className="-scale-x-100 flex-none h-[hypot(11.2011cqw,64.8607cqh)] rotate-[24.85deg] skew-x-[-33.25deg] w-[hypot(-88.7989cqw,-35.1393cqh)]">
                          <div className="mask-position-[41.816px_54.934px,_35.816px_55.375px] mask-size-[343px_88px,_361px_120px] relative size-full" style={{ maskImage: `url("${imgRectangle346242097}"), url("${imgImage6346689}")` }}>
                            <div className="absolute inset-[-15.21%_-11.93%]">
                              <img alt="" className="block max-w-none size-full" src={imgVector700} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bottom-[-20.23px] flex h-[58.024px] items-center justify-center right-[-48.03px] w-[113.521px]" data-node-id="169:63132">
                        <div className="flex-none rotate-[59.94deg] scale-y-85 skew-x-[-32.02deg]">
                          <div className="h-[81.616px] mask-position-[-277.506px_-50.202px,_-283.506px_-49.761px] mask-size-[343px_88px,_361px_120px] relative w-[63.799px]" style={{ maskImage: `url("${imgRectangle346242097}"), url("${imgImage6346689}")` }}>
                            <div className="absolute inset-[-25.47%_-32.58%]">
                              <img alt="" className="block max-w-none size-full" src={imgVector698} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute contents left-[16px] top-[40.87px]" data-node-id="169:63135">
                <div className="absolute content-stretch flex flex-col gap-[6px] items-start left-[16px] top-[40.87px] w-[169.991px]" data-node-id="169:63136" data-name="text">
                  <div className="content-stretch flex gap-[5.591px] items-center relative shrink-0 w-[158.401px]" data-node-id="169:63137">
                    <div className="h-[14px] relative shrink-0 w-[88.261px]" data-node-id="169:63138" data-name="Union">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion} />
                    </div>
                    <div className="absolute h-[14px] left-0 top-0 w-[88.261px]" data-node-id="169:63143" data-name="黑金会员权益">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={img2} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[183px]" data-node-id="169:63146">
                    <p className="[word-break:break-word] font-['FZVariable-LanTingHeiK:Normal'] leading-[normal] not-italic opacity-60 relative shrink-0 text-[#f5e9dd] text-[10px] whitespace-nowrap" data-node-id="169:63147">{`尊享专属权益，守护更进一步 `}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white col-1 content-stretch cursor-pointer flex items-center justify-center ml-0 mt-0 pb-[4px] relative rounded-[24px] row-1 w-[343.004px]" data-node-id="169:63149">
            <a className="block h-[86px] relative shrink-0 w-[109px]" data-node-id="169:63150" data-name="个人中心卡片">
              <div className="absolute bg-white inset-0 rounded-[24px]" data-node-id="I169:63150;1089:37327" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col inset-[8.14%_28.44%_13.95%_27.53%] items-center justify-center leading-[normal] not-italic text-[#111] text-center whitespace-nowrap" data-node-id="I169:63150;1089:37326">
                <p className="font-['Babycare_type_TEXT:Bold'] relative shrink-0 text-[24px]" data-node-id="I169:63150;1089:37323">
                  2
                </p>
                <p className="font-['PingFang_SC:Regular'] opacity-50 relative shrink-0 text-[12px]" data-node-id="I169:63150;1089:37324">
                  我的宝宝
                </p>
              </div>
            </a>
            <a className="block h-[86px] relative shrink-0 w-[109px]" data-node-id="169:63151">
              <div className="absolute bg-white inset-0 rounded-[24px]" data-node-id="I169:63151;1089:37327" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col inset-[8.14%_28.44%_13.95%_27.53%] items-center justify-center leading-[normal] not-italic text-[#111] text-center whitespace-nowrap" data-node-id="I169:63151;1089:37326">
                <p className="font-['Babycare_type_TEXT:Bold'] relative shrink-0 text-[24px]" data-node-id="I169:63151;1089:37323">
                  4
                </p>
                <p className="font-['PingFang_SC:Regular'] opacity-50 relative shrink-0 text-[12px]" data-node-id="I169:63151;1089:37324">
                  家庭成员
                </p>
              </div>
            </a>
            <a className="block h-[86px] relative shrink-0 w-[109px]" data-node-id="169:63152">
              <div className="absolute bg-white inset-0 rounded-[24px]" data-node-id="I169:63152;1089:37327" />
              <div className="[word-break:break-word] absolute content-stretch flex flex-col inset-[8.14%_28.44%_13.95%_27.53%] items-center justify-center leading-[normal] not-italic py-[6px] text-[#111] text-center whitespace-nowrap" data-node-id="I169:63152;1089:37326">
                <p className="font-['Babycare_type_TEXT:Bold'] relative shrink-0 text-[24px]" data-node-id="I169:63152;1089:37323">
                  3
                </p>
                <p className="font-['PingFang_SC:Regular'] opacity-50 relative shrink-0 text-[12px]" data-node-id="I169:63152;1089:37324">
                  我的设备
                </p>
              </div>
            </a>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[28px] h-[324px] items-center px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63153" data-name="me_list">
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="169:63154" data-name="me_list">
            <div className="content-stretch flex gap-[12px] h-[24px] items-center relative shrink-0" data-node-id="169:63155" data-name="me_list/content">
              <div className="relative shrink-0 size-[24px]" data-node-id="169:63156" data-name="icon_24px-母婴好物">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
              </div>
              <div className="content-stretch flex h-[24px] items-start justify-center py-px relative shrink-0" data-node-id="169:63157">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic opacity-70 relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="169:63158">
                  母婴好物
                </p>
              </div>
            </div>
            <div className="h-[20px] relative shrink-0 w-[8px]" data-node-id="169:63159" data-name="Chevron">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
            </div>
          </div>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="169:63161" data-name="me_list">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="169:63162" data-name="me_list/content">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="169:63163" data-name="icon_24px-育儿交流">
                <div className="absolute contents inset-[14.91%_8.33%]" data-node-id="I169:63163;499:10174">
                  <div className="absolute flex inset-[14.91%_8.33%] items-center justify-center" data-node-id="I169:63163;499:9886" style={{ containerType: "size" }}>
                    <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                      <div className="relative size-full">
                        <div className="absolute inset-[-4.45%_-3.75%]">
                          <img alt="" className="block max-w-none size-full" src={imgRectangle34627323} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bg-[#e10042] bottom-[41.67%] left-[43.75%] right-1/2 top-[41.67%]" data-node-id="I169:63163;499:9891" />
                  <div className="absolute bg-[#e10042] inset-[41.67%_29.17%_41.67%_64.58%]" data-node-id="I169:63163;499:9892" />
                  <div className="absolute bottom-[62.91%] left-[12.5%] right-1/2 top-[16.67%]" data-node-id="I169:63163;499:9893">
                    <div className="absolute inset-[-3.71%_-8.08%_-15.3%_-1.66%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector1677} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex h-[24px] items-start justify-center py-px relative shrink-0" data-node-id="169:63164">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic opacity-70 relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="169:63165">
                  育儿交流
                </p>
              </div>
            </div>
            <div className="h-[20px] relative shrink-0 w-[8px]" data-node-id="169:63166" data-name="Chevron">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
            </div>
          </div>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="169:63168" data-name="me_list">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="169:63169" data-name="me_list/content">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="169:63170" data-name="icon_24px-客服">
                <div className="-translate-x-1/2 absolute h-[20px] left-1/2 top-px w-[22px]" data-node-id="I169:63170;499:10175">
                  <div className="absolute inset-[-0.62%_-3.41%_-3.75%_-3.41%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup2053140026} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex h-[24px] items-start justify-center py-px relative shrink-0" data-node-id="169:63171">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic opacity-70 relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="169:63172">
                  客服
                </p>
              </div>
            </div>
            <div className="h-[20px] relative shrink-0 w-[8px]" data-node-id="169:63173" data-name="Chevron">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
            </div>
          </div>
          <a className="content-stretch cursor-pointer flex items-center justify-between relative shrink-0 w-full" data-node-id="169:63175" data-name="me_list">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="169:63176" data-name="me_list/content">
              <Icon24Px className="relative shrink-0 size-[24px]" property1="帮助Q&A" />
              <div className="content-stretch flex h-[24px] items-start justify-center py-px relative shrink-0" data-node-id="169:63178">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic opacity-70 relative shrink-0 text-[#111] text-[14px] text-left whitespace-nowrap" data-node-id="169:63179">{`帮助Q&A`}</p>
              </div>
            </div>
            <div className="h-[20px] relative shrink-0 w-[8px]" data-node-id="169:63180" data-name="Chevron">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
            </div>
          </a>
          <a className="content-stretch cursor-pointer flex items-center justify-between relative shrink-0 w-full" data-node-id="169:63182" data-name="me_list">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="169:63183" data-name="me_list/content">
              <Icon24Px className="overflow-clip relative shrink-0 size-[24px]" property1="意见反馈" />
              <div className="content-stretch flex h-[24px] items-start justify-center py-px relative shrink-0" data-node-id="169:63185">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic opacity-70 relative shrink-0 text-[#111] text-[14px] text-left whitespace-nowrap" data-node-id="169:63186">
                  意见反馈
                </p>
              </div>
            </div>
            <div className="h-[20px] relative shrink-0 w-[8px]" data-node-id="169:63187" data-name="Chevron">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
            </div>
          </a>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="169:63189" data-name="me_list">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="169:63190" data-name="me_list/content">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="169:63191" data-name="icon_24px-设置">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[20px] top-1/2" data-node-id="I169:63191;499:10176">
                  <div className="absolute inset-[-2.2%_0]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup2053140027} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex h-[24px] items-start justify-center py-px relative shrink-0" data-node-id="169:63192">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic opacity-70 relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="169:63193">
                  设置
                </p>
              </div>
            </div>
            <div className="h-[20px] relative shrink-0 w-[8px]" data-node-id="169:63194" data-name="Chevron">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex h-[44px] items-center justify-end right-[20px] top-[64px]" data-node-id="169:63196">
        <div className="h-[44px] relative shrink-0 w-[56px]" data-node-id="169:63197" data-name="btn">
          <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[21.6px]" data-node-id="169:63198" data-name="background" />
          <Icon24Px className="absolute left-[16px] size-[24px] top-[10px]" property1="通知" />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bottom-0 h-[120px] left-1/2 overflow-clip w-[375px]" data-node-id="169:63200" data-name="bottom">
        <div className="-translate-x-1/2 absolute bg-gradient-to-b bottom-0 from-[rgba(246,246,246,0)] h-[120px] left-1/2 to-[#f6f6f6] via-[#f6f6f6] via-[20%] w-[375px]" data-node-id="I169:63200;475:14861" data-name="bg" />
        <div className="absolute bottom-[36px] drop-shadow-[0px_16px_15px_rgba(0,0,0,0.05)] h-[62px] left-[28px] rounded-[100px] w-[319px]" data-node-id="I169:63200;930:20787" data-name="stroke" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex gap-px items-center left-1/2 top-[calc(50%-7px)]" data-node-id="I169:63200;930:20788" data-name="items">
          <a className="content-stretch cursor-pointer flex flex-col items-start relative rounded-[27px] shrink-0 w-[75px]" data-node-id="I169:63200;1091:39268" data-name="Tabbar_item">
            <div className="content-stretch flex flex-col h-[48px] items-center justify-center relative rounded-[27px] shrink-0 w-full" data-node-id="I169:63200;1091:39268;5201:65953" data-name="Tabbar_item">
              <div className="relative shrink-0 size-[24px]" data-node-id="I169:63200;1091:39268;5201:65954" data-name="icon_24px/Tabbar">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24PxTabbar} />
              </div>
            </div>
          </a>
          <a className="content-stretch cursor-pointer flex flex-col items-start relative rounded-[27px] shrink-0 w-[75px]" data-node-id="I169:63200;1091:39529" data-name="Tabbar_item">
            <div className="content-stretch flex flex-col h-[48px] items-center justify-center relative rounded-[27px] shrink-0 w-full" data-node-id="I169:63200;1091:39529;5201:65953" data-name="Tabbar_item">
              <Icon24PxTabbar className="overflow-clip relative shrink-0 size-[24px]" name="场景" />
            </div>
          </a>
          <a className="content-stretch cursor-pointer flex flex-col items-start relative rounded-[27px] shrink-0 w-[75px]" data-node-id="I169:63200;1091:40128" data-name="Tabbar_item">
            <div className="content-stretch flex flex-col h-[48px] items-center justify-center relative rounded-[27px] shrink-0 w-full" data-node-id="I169:63200;1091:40128;5201:65953" data-name="Tabbar_item">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I169:63200;1091:40128;5201:65954" data-name="icon_24px/Tabbar">
                <div className="absolute contents left-[1.36px] top-[1.7px]" data-node-id="I169:63200;1091:40128;5201:65954;1154:50531">
                  <div className="absolute h-[20.915px] left-[1.36px] top-[1.7px] w-[22.354px]" data-node-id="I169:63200;1091:40128;5201:65954;1154:50532">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140051} />
                  </div>
                </div>
              </div>
            </div>
          </a>
          <div className="content-stretch flex flex-col items-start relative rounded-[27px] shrink-0 w-[75px]" data-node-id="I169:63200;1091:40935" data-name="Tabbar_item">
            <div className="bg-[#2f2f2f] content-stretch flex flex-col h-[48px] items-center justify-center px-[8px] relative rounded-[40px] shrink-0 w-full" data-node-id="I169:63200;1091:40935;5201:72469" data-name="Tabbar_item">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I169:63200;1091:40935;5201:72470" data-name="icon_24px/Tabbar">
                <div className="absolute h-[20px] left-[3.36px] top-[1.88px] w-[17.27px]" data-node-id="I169:63200;1091:40935;5201:72470;1154:50577">
                  <div className="absolute inset-[0_0_-3.75%_0]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup2053140053} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Component className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" />
      </div>
    </div>
  );
}
