import React from "react";

type TableProps = React.PropsWithChildren<{}>;

export default function Table({ children }: TableProps) {
	return <table className="default">{children}</table>;
}


