export enum Identity_Type_Enum {
	ID = '1',
	PASSPORT = '2',
	DRVINGLICENSE = '3',
	OTHERDOCUMENTS = '4'
}
export enum IdentityAuditStatus_Enum {
	// 0、未审核，1、通过，2、未通过 3未认证
	UNSUBMITTED = 0,
	REVIEWING = 1,
	REVIEWED = 2,
	REVIEWFAILURE = 3
}
